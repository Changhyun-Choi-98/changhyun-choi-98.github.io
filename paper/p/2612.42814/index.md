---
layout: paper-brief
nav_exclude: true
section: paper
title: "LazyRUA: Why Plan Again When You Can Act?"
description: "LazyRUA cut planner calls by 26.3% in 400 paired LIBERO simulations. Why did it finish 210 episodes within four calls against Fast-RUA’s 11, yet lose four overall?"
paper_id: arxiv:2612.42814
permalink: /paper/p/2612.42814/
comment_id: paper-2612.42814
date: '2026-12-29'
published_on: '2026-12-26'
language: en
comments: true
authors: ["Waikit Xiu", "Zhiwei Chen", "Boyuan Zheng", "Jiye Liu", "Yuanhao Bai", "Zhongtao Rao", "Ziyu Lin", "Qiang Lu", "Mingyang Zhao", "Haoang Li", "Xinhu Zheng"]
affiliations: ["The Hong Kong University of Science and Technology (Guangzhou)", "The University of Hong Kong", "Tongji University", "Central South University", "Tsinghua University", "Sun Yat-sen University", "Academy of Mathematics and Systems Science, Chinese Academy of Sciences", "Microsoft Research"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.42814v1
aliases: ["LazyRUA"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.42814v1
summary: "LazyRUA can measure a destination again and act on the new coordinates without another call to a 27B planner. Across 400 paired LIBERO simulations, it cut calls by 26.3% and mean active time by 11.0%, retaining 355 of Fast-RUA’s 359 successes."
summary_ko: "LazyRUA는 목적지를 다시 측정한 뒤 27B planner를 또 부르지 않고도 새 좌표로 이동할 수 있다. LIBERO simulation에서 같은 초기 상태 400개로 비교했을 때 planner 호출은 26.3%, 평균 active time은 11.0% 줄었고 Fast-RUA가 성공한 359건 중 355건을 완수했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-manipulation, topic.robot-learning, topic.representation-learning, contribution.method, artifact.controller, system.rua, system.code-as-policy, family.vlm, agent.tool-use, agent.code-generation, agent.replanning, goal.inference-acceleration, goal.compute-efficiency]
featured_tags: [system.rua, agent.replanning, artifact.controller, bench.libero, metric.latency]
conditions:
  - label: "LazyRUA · paired grasp interventions and supervised continuation training on LIBERO"
    source: "§§3.3–3.4 and 4.1–4.2, Fig. 3, Eqs. 3–7, Table 3"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, role.controller, backbone.transformer, mechanism.regression, learning.supervised-learning, objective.action-regression, objective.reconstruction, transfer.distillation, bench.libero, task.grasping, datasource.simulation-data, collectionmethod.policy-rollouts, traincoverage.multi-task-training, dataunit.trajectory, alignment.paired, annotation.action-label, repro.hyperparameters]
  - label: "LazyRUA · separate observation and grasp routines trained on LIBERO starts 40–49"
    source: "§§3.2 and 4.1–4.2"
    tags: [methodrole.proposed-method, role.controller, backbone.rnn, task.grasping, bench.libero, datasource.simulation-data, traincoverage.multi-task-training, mechanism.regression]
  - label: "LazyRUA · frozen Fast-RUA-27B-RL with local checks · 400 matched LIBERO starts"
    source: "Figs. 1–2 and 4, Algorithm 1, §§3.1–3.5 and 4.1–4.5, Tables 1–3"
    tags: [methodrole.proposed-method, lineage.vlm, adapt.frozen-backbone, adapt.module-addition, role.planner, role.controller, role.executor, backbone.transformer, backbone.rnn, inference.deterministic, acceleration.caching, acceleration.speculative-decoding, evalenv.simulation, bench.libero, task.pick-and-place, task.grasping, scenario.multi-stage, modality.language, cameraview.multi-view, action.policy-code, action.gripper-command, action.cartesian-delta, action.discrete-skill, execution.closed-loop, execution.event-triggered-control, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency, repro.environment-spec]
    sensors:
      - [modality.depth, cameraview.wrist-camera, site.wrist, origin.simulated, use.controller-feedback]
      - [modality.proprioception, granularity.end-effector, origin.simulated, use.controller-feedback]
      - [signal.slip, origin.simulated, use.controller-feedback]
  - label: "Fast-RUA · same frozen 27B planner at every turn · 400 matched LIBERO starts"
    source: "§§4.1–4.3, Fig. 4, Tables 1–3"
    tags: [methodrole.baseline, adapt.frozen-backbone, role.planner, inference.deterministic, acceleration.caching, acceleration.speculative-decoding, evalenv.simulation, bench.libero, modality.language, action.policy-code, execution.closed-loop, protocol.closed-loop-rollout, protocol.automated-scoring, evalcoverage.multi-task-evaluation, probe.matched-baseline, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Static Controller · current feedback with the original slots at every update · 400 LIBERO starts"
    source: "§§4.1 and 4.4–4.5, Tables 1 and 4"
    tags: [methodrole.ablation, role.controller, backbone.transformer, evalenv.simulation, bench.libero, protocol.closed-loop-rollout, probe.controlled-ablation, ablation.data-matched, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Local Routines · observation and grasp without planner-conditioned grasp confirmation or continuation · 400 LIBERO starts"
    source: "§4.5, Fig. 1, Table 4"
    tags: [methodrole.ablation, backbone.rnn, role.controller, task.grasping, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Geometry-only · transport and release using measured geometry · 400 LIBERO starts"
    source: "§4.5, Table 4"
    tags: [methodrole.ablation, role.controller, task.pick-and-place, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, probe.controlled-ablation, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "Extra 0.95 confidence cutoff · 400 LIBERO starts and the changed outcome on Goal task 2, start 11"
    source: "§4.5, Table 4"
    tags: [methodrole.ablation, role.controller, bench.libero, evalenv.simulation, protocol.closed-loop-rollout, probe.controlled-ablation, probe.error-analysis, statistics.paired-trials, metric.success-rate, metric.latency]
  - label: "LIBERO Long task 1, start 17 · local transport and a 520-step failure"
    source: "§4.4, Table 2"
    tags: [methodrole.proposed-method, bench.libero, evalenv.simulation, scenario.long-horizon, execution.closed-loop, protocol.closed-loop-rollout, probe.error-analysis, statistics.paired-trials]
  - label: "Simulated SO-101 · 39 planner programs across 13 tasks with scripted motion replay"
    source: "Fig. 5 and §4.4"
    tags: [role.planner, action.policy-code, armcount.single-arm, evalenv.simulation, protocol.qualitative-demo, task.pick-and-place, task.button-pressing]
figures:
  - image: /paper/p/2612.42814/images/figure-1.png
    alt:
      en: "Scene and wrist views feed a choice of observation, grasp, continuation or replanning. The plots compare planning time, calls and success."
      ko: "Scene view와 wrist view를 보고 관측, grasp, continuation, replanning 중 하나를 고르는 흐름과 planner 소요 시간, 호출 수, success rate 비교."
    caption:
      en: "The bottom panels change the reference. LazyRUA loses one percentage point against Fast-RUA in the middle and gains one against Local Routines on the right."
      ko: "아래 그래프에서 비교 대상이 바뀐다. LazyRUA의 success rate는 가운데 Fast-RUA보다 1%p 낮고 오른쪽 Local Routines보다 1%p 높다."
    locator: "Fig. 1"
    source: https://arxiv.org/pdf/2612.42814v1#page=1
  - image: /paper/p/2612.42814/images/figure-2.png
    alt:
      en: "Four slots initialized by the planner pass through successive updates, a rejected candidate and a new planner call."
      ko: "Planner가 초기화한 slot 네 개를 갱신하다가 후보가 탈락하면 planner를 다시 호출하는 과정."
    caption:
      en: "Follow the middle row. At turn t + 1 the candidate fails the checks. The planner reads the intervening history and refreshes the four slots before local execution resumes."
      ko: "가운데 줄의 t + 1에서 후보가 검사를 통과하지 못한다. Planner가 그동안 쌓인 기록을 읽고 slot 네 개를 새로 초기화한 뒤 다시 local program을 실행할 수 있다."
    locator: "Fig. 2"
    source: https://arxiv.org/pdf/2612.42814v1#page=3
  - image: /paper/p/2612.42814/images/figure-3.png
    alt:
      en: "Two grasp attempts share a prefix and differ in closure height. The planner labels both outcomes."
      ko: "같은 상태에서 gripper를 닫는 높이만 다르게 두 번 시도하고 planner가 각 결과에 label을 부여하는 과정."
    caption:
      en: "Subtract the upper branch from the lower one. Even when both branches select the same operation, their projected planner states can still differ."
      ko: "아래 파란 경로의 값에서 위쪽 주황 경로의 값을 뺀다. 두 경우 모두 같은 operation을 골라도 projection을 거친 planner state에는 차이가 남을 수 있다."
    locator: "Fig. 3"
    source: https://arxiv.org/pdf/2612.42814v1#page=4
  - image: /paper/p/2612.42814/images/figure-4.png
    alt:
      en: "LIBERO completion against calls and active time, followed by counts of programs, updates and episodes."
      ko: "LIBERO에서 호출 수와 active time에 따른 누적 완료 비율, local program 수와 update 순서별 분포."
    caption:
      en: "Read each dashed line at 50% of all 400 starts. Panel d counts individual continuations. Panel e counts each episode once at the deepest update it used for a continuation."
      ko: "위쪽 점선은 전체 400건 중 절반을 완료한 지점이다. 아래 d는 continuation 횟수다. e는 각 episode에서 continuation에 사용한 가장 늦은 update를 찾아 해당 칸에 한 번만 기록한다."
    locator: "Fig. 4"
    source: https://arxiv.org/pdf/2612.42814v1#page=6
---

## At a Glance

- **Problem.** A robot may have to measure a destination after lifting an object. Asking a large planner to write fresh code at every measurement keeps the arm waiting.
- **Contribution.** LazyRUA lets a small controller use the new coordinates immediately when it has a valid program for the next operation.
- **Novelty.** During training the gripper tries two closure heights from the same state. The controller learns how the planner changes its decision and its internal representation in response.
- **Evidence.** Across 400 paired LIBERO simulations, LazyRUA finished 210 episodes within four planner calls against 11 for Fast-RUA. Over complete episodes, mean active time fell from 15.04 to 13.38 seconds.
- **Limitation.** Fast-RUA ultimately finished four more episodes. The authors also used the 400 evaluation starts to compare designs during development.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Where should the gripper go after a lift?

Several objects have to go into the same container. The planner chooses one and writes a program to grasp it. When the program returns, the robot may know whether the object is still in the gripper and have a better estimate of the container center. Carrying the object over that center is now a reasonable next move. If the gripper closed on air, the very same destination coordinates are useless for transport. The controller has to decide both what the feedback permits and where to move. [§§3.1–3.2](https://arxiv.org/pdf/2612.42814v1#page=3)

[Fast-RUA trains a planner to issue short tool calls](/paper/p/2612.06021/). The LazyRUA study keeps that 27B planner frozen. One turn runs one program, which can perform several measurements or motions before it returns images and messages. Fast-RUA requests a new program on every turn. LazyRUA can assemble one on the CPU when the result arrives. The local interface first has to match the source and destination phrases to objects the tools can measure. If objects need distinct landing sites on a shared surface, the planner handles the task throughout. [§2](https://arxiv.org/pdf/2612.42814v1#page=2) · [§3.2](https://arxiv.org/pdf/2612.42814v1#page=3) · [Table 3](https://arxiv.org/pdf/2612.42814v1#page=5)

The agent keeps two records. Its measurement record holds object locations and their ages, occupied sites, gripper pose and contact. Four learned vectors called slots carry information from the last planner call and the tool results since then. At each call, before the planner decodes its program, LazyRUA takes the final layer’s 5,120 prompt features, centers them and projects them onto 64 principal directions fitted on training data. It rescales each coordinate and clips it to the range from −4 to 4. An affine map and layer normalization produce four initial slots of width 96. [§3.3, Eq. 3](https://arxiv.org/pdf/2612.42814v1#page=3)

{% assign loop_figure = page.figures[1] %}
{% include paper-figure.html figure=loop_figure lang="en" %}

### Which local program can run?

A 64-unit gated recurrent network (GRU) uses the interaction history to choose a perception tool and view. It can request a wrist image even before the first planner call. A separate 40-unit GRU uses paired measurements to propose grasp coordinates and score the attempt. These routines get first choice. While a slot update is available, the controller also processes the last result even if a routine has a proposal. This matters when the routine asks for another view. The next decision can still use what happened before that request. [§3.2](https://arxiv.org/pdf/2612.42814v1#page=3) · [Algorithm 1](https://arxiv.org/pdf/2612.42814v1#page=4)

| Input or output | What changes at a program return |
| --- | --- |
| Action and feedback token | Encode the executed calls, coordinates and geometry with flags for holding, empty closure or slip. |
| View token | Pool the first and last returned views to 4 × 4 values per channel each. |
| Slot update | Project each token to width 96. Add role embeddings to the four slots and two tokens. A shared four-head Transformer with feedforward width 192 updates the sequence. Keep and normalize the first four outputs. |
| Decision | A softmax head on slot one gives eight operation probabilities. A tanh head on slot two gives three normalized displacement components. |

The operation labels are defer, inspect, reacquire, transport, lower, release, lift and contact. Defer offers no continuation. A grasp routine needs contact to win with probability at least 0.65. That prediction lets the robot **attempt** the grasp. The executor still checks descent and contact before lifting. An empty closure rules out transport and leaves reacquisition available. [Eqs. 4–5 and §3.5](https://arxiv.org/pdf/2612.42814v1#page=4) · [Geometry checks](https://arxiv.org/pdf/2612.42814v1#page=5)

If the routines have no proposal, the controller can construct a continuation. Suppose transport wins with probability at least 0.65 on a fresh update, the robot has evidence of holding the object and the gripper pose is known. For a destination center (cx, cy) in meters and displacement (dx, dy, dz), the target in meters is **(cx + 0.1dx, cy + 0.1dy, 0.2 + 0.2dz)**. The horizontal coordinates follow the measurement. The height has its own reference of 0.2 m. The paper leaves the global frame origin unspecified. [Eq. 2](https://arxiv.org/pdf/2612.42814v1#page=3)

For example, dx = 0.5 and dy = 0.6 would place the target 5 cm and 6 cm off center. Those offsets give a horizontal distance of about 7.8 cm, beyond the 7.2 cm limit. This illustrative calculation would send the decision back to the planner even with high confidence. The destination measurement must also be at most ten turns old, the target must clear the destination vertically by at least 6.5 cm and the path must pass the workspace and obstruction checks. [§3.5](https://arxiv.org/pdf/2612.42814v1#page=5)

A successful transport measures the destination again. A later release can use that reading and opens the gripper only after a successful descent. After every turn the agent appends the program and its result to the instruction and initial views in the transcript. Each planner call allows at most four slot updates. Observation routines can still run after that. Whenever no local candidate passes, the planner reads the full transcript, writes the next program and resets the slots. Execution ends when the task ends or the execution budget runs out. The simulator judges success. [§3.2](https://arxiv.org/pdf/2612.42814v1#page=3) · [Algorithm 1](https://arxiv.org/pdf/2612.42814v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.42814v1#page=5)

### What does closing 9 cm higher teach the controller?

{% assign pairs_figure = page.figures[2] %}
{% include paper-figure.html figure=pairs_figure lang="en" %}

The authors restore the simulator to just before closure. One attempt follows the original grasp. The other raises the gripper 9 cm before closing. The frozen planner reads the two outcomes separately. If both attempts succeed and it chooses transport twice, the difference between the two one-hot operation labels is zero. The two sets of prompt features can still differ. Keeping those pairs gives the controller a training signal even when the operation stays the same. [§3.4, Fig. 3](https://arxiv.org/pdf/2612.42814v1#page=4)

For each update, the next recorded program supplies the operation label and, where a template fits, the target displacement. The loss combines class-weighted cross-entropy, 2.5 times the valid displacement error and 0.5 times the error in reconstructing the next projected prompt from all four slots. Each term is averaged over its valid entries. Class weights scale as inverse square root frequency and are clipped to 0.55–2.5. Both regression errors use smooth L1 with transition points 0.12 and 1 respectively. On the first update after the intervention, the authors also subtract the raised branch from the original branch. They penalize smooth L1 error in the predicted representation difference with weight 0.4 and squared error between the probability difference and the one-hot label difference with weight 0.5. Only training needs two branches or the reconstruction head. Replanning follows from the execution checks. [Eqs. 6–8](https://arxiv.org/pdf/2612.42814v1#page=4)

### What if the agent asks for one more wrist view?

On LIBERO Goal task 2, start 11, the third turn proposed a wrist depth query with a score of 0.59. The 0.65 rule above applies to continuations and grasp confirmation. The standard controller accepted this observation request and eventually failed after 36 planner calls and 43.3 seconds. With an additional confidence cutoff of 0.95, the agent rejected the same query and returned control to the planner. It succeeded with two calls in 8.2 seconds. The paper identifies the decision and final verdict in each run. It gives no complete sequence of intervening commands. [§3.5](https://arxiv.org/pdf/2612.42814v1#page=4) · [§4.5, additional confidence threshold](https://arxiv.org/pdf/2612.42814v1#page=8)

That one recovery saved 35.1 seconds. Across the other 399 starts the stricter rule cost an extra 28.9 seconds combined. It added 47 calls overall and changed just this one verdict. Mean active time was 13.37 seconds against 13.38 for the standard controller. [Table 4](https://arxiv.org/pdf/2612.42814v1#page=8)

## Evidence

### How many episodes finish within four planner calls?

The authors matched ten initial states by hash for each of 40 LIBERO tasks. Spatial, Object, Goal and Long each supply 100 starts. The simulator scores complete episodes. The agent sees scene and wrist views and tool feedback, including gripper state. The paper describes contact as tool feedback and leaves the LIBERO arm model and sensor hardware unspecified. All trials here are simulated. The three main policies share a single H100 80 GB per matched group, a frozen Fast-RUA-27B-RL planner, greedy decoding and a separate prefix cache per episode. Their execution order rotates after warm-up. [Fig. 1](https://arxiv.org/pdf/2612.42814v1#page=1) · [§4.1 and Table 3](https://arxiv.org/pdf/2612.42814v1#page=5) · [§4.2](https://arxiv.org/pdf/2612.42814v1#page=6)

The 145,899-parameter continuation controller trained on 5,225 windows of up to four updates, including 355 intervention pairs. It used states 0–8 per task for training and state 9 for checkpoint selection. The authors trained with AdamW and selected epoch 170 of 180. The two GRUs trained separately on states 40–49. The evaluation starts, states 11–20, also served for design comparisons during development and fall within the planner’s upstream training range. [§§4.1–4.2](https://arxiv.org/pdf/2612.42814v1#page=5)

{% assign budget_figure = page.figures[3] %}
{% include paper-figure.html figure=budget_figure lang="en" %}

The authors applied each budget to recorded episodes afterward. They counted a success only if the episode finished within the budget and kept all failures in the denominator. At four calls, LazyRUA had finished 210/400 and Fast-RUA 11/400. At seven calls those totals were 267 and 222. LazyRUA thus needed four calls to reach 50% completion and Fast-RUA seven. Over those three extra calls the lead shrank from 199 to 45. With active time as the sole constraint, the two policies reached 202 completions at 10.1 and 12.1 seconds respectively. Neither policy knew the cutoffs while acting. [Fig. 4 and Eq. 10](https://arxiv.org/pdf/2612.42814v1#page=6) · [§4.3](https://arxiv.org/pdf/2612.42814v1#page=7)

| LIBERO simulation · same 400 starts | Solved | Calls per episode | Planner time | Active time |
| --- | ---: | ---: | ---: | ---: |
| Fast-RUA · plan every turn | 359/400 | 8.99 | 8.78 s | 15.04 s |
| Local Routines · local observation and grasp | 351/400 | 7.86 | 7.73 s | 14.20 s |
| Geometry-only · add geometric transport and release | 300/400 | 6.91 | 7.00 s | 13.79 s |
| Static Controller · reuse initial slots | 347/400 | 6.76 | 7.21 s | 13.59 s |
| LazyRUA · carry updated slots | 355/400 | 6.62 | 7.06 s | 13.38 s |

The means include failures. Active time adds state extraction, local inference, perception and simulated execution to planner time. A request actually took longer on average with LazyRUA, rising from 0.98 to 1.07 seconds. Total requests fell from 3,594 to 2,647. Of 1,021 local programs, 387 obtained observations, 138 attempted grasps and 496 continued from feedback. LazyRUA took 74 more turns, so it saved 947 requests. On the 355 starts both solved, active time fell from 12.86 to 10.86 seconds. [Tables 1–2](https://arxiv.org/pdf/2612.42814v1#page=5) · [Eq. 9](https://arxiv.org/pdf/2612.42814v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.42814v1#page=8)

Both policies failed on 41 starts. Only Fast-RUA solved the remaining four, two each in Goal and Long. The success rate fell one percentage point from 89.75% to 88.75%. In 10,000 paired bootstrap samples of tasks within suites, the 95% interval for the difference ran from −2.25 to 0.00 percentage points. That interval describes task variation with this model and setup. [Table 2](https://arxiv.org/pdf/2612.42814v1#page=5) · [§4.3](https://arxiv.org/pdf/2612.42814v1#page=7)

### Which decisions account for the difference?

Local Routines omits both the planner’s contribution to grasp confirmation and the controller’s continuations. Restoring both saved 496 calls, with seven new successes and three losses. The number of calls saved happens to equal the number of continuation programs, but this comparison changes two decisions at once. Geometry-only already allows transport and release after a confirmed grasp. On Object it used 32 fewer calls than LazyRUA and both solved 100/100. Over all four suites, Geometry-only spent 0.06 seconds less per episode on planning yet took 0.41 seconds longer in active time. [§4.5, Table 4](https://arxiv.org/pdf/2612.42814v1#page=8)

Static trains separately with the same starts, capacity, templates and checks. It feeds the initial slots into every update, retaining current feedback, the measurement record and routine histories. Static alone saved 889 of the 947 calls that LazyRUA saved against Fast-RUA. Carrying updated slots forward saved another 58 calls and added eight successes. [§4.1](https://arxiv.org/pdf/2612.42814v1#page=5) · [§4.5](https://arxiv.org/pdf/2612.42814v1#page=8)

Goal task 4 accounts for seven of those eight successes and 56 of the 58 additional calls saved. Both controllers issued identical first three programs on each of ten starts. Their fourth programs used the same motion template with different targets. On the seven starts only LazyRUA solved, its targets were 14.8–31.4 mm higher. The horizontal offsets changed too, so the comparison cannot isolate height. Static exhausted 300 control steps on each of those seven starts. Across the task, LazyRUA solved 9/10 with 24 calls in total against 2/10 with 80 calls for Static. [§4.4](https://arxiv.org/pdf/2612.42814v1#page=7) · [§4.5](https://arxiv.org/pdf/2612.42814v1#page=8)

Even there, on start 15, Fast-RUA succeeded in six turns. LazyRUA used four local programs in eleven turns, leaving seven calls and a failure. Long offered fewer chances to act locally. In 65/100 episodes LazyRUA never did. On Long task 1, start 17, both policies agreed for nine programs before LazyRUA chose local transport. Both made 17 calls. Fast-RUA finished in 408 control steps and LazyRUA ran out at 520. [§4.4, Goal](https://arxiv.org/pdf/2612.42814v1#page=7) · [§4.4, Long](https://arxiv.org/pdf/2612.42814v1#page=8)

A separate simulated SO-101 demonstration helps explain why motion count is a poor guide to savings. The planner generated all 39 programs for 13 tasks. A single program covered all seven Hanoi moves, leaving no call to skip between moves. Replay times combine recorded decisions and scripted motion. [Fig. 5 and §4.4](https://arxiv.org/pdf/2612.42814v1#page=7)

## Further Analysis

For a robot that repeatedly measures a destination, I would keep the measured coordinates separate from the decision to carry, then track how many extra turns each local decision costs. [Eq. 9](https://arxiv.org/pdf/2612.42814v1#page=6)

**Limitation (authors).** The checks establish immediate feasibility, and training pairs change only the closure height. The response to occlusion or a shifted object remains open. [§5](https://arxiv.org/pdf/2612.42814v1#page=8)

**Proposed check.** On fresh starts, shift the destination after grasping and give both methods the same new measurement. Compare local transport with an immediate planner call on successful placements, recovery turns and time to completion.

### Related Papers

- [How FlashRUA interrupts a queued lift when the gripper closes on air](/paper/p/2612.13580/)
- [How SpecRUA prepares a basket query during a lift while the remote model keeps the motion decision](/paper/p/2612.14929/)
- [How Robo-Pi checks whether a jar rose with the gripper before moving sideways](/paper/p/2612.38661/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 물체를 들어 올린 뒤 목적지를 다시 측정해야 할 때가 있다. 측정할 때마다 대형 planner에 새 코드를 요청하면 그동안 팔이 기다려야 한다.
- **기여.** LazyRUA는 작은 controller가 다음 동작을 실행할 수 있다고 판단하면 방금 얻은 좌표로 곧바로 program을 만든다.
- **Novelty.** 같은 상태에서 gripper를 닫는 높이만 바꿔 두 번 시도한다. 그 결과에 따라 planner가 다음 동작을 어떻게 바꾸고 내부 representation이 얼마나 달라지는지 함께 학습한다.
- **검증.** LIBERO simulation 400쌍에서 planner 호출 네 번 이내에 완료한 건수는 LazyRUA 210건, Fast-RUA 11건이었다. 전체 episode의 평균 active time은 15.04초에서 13.38초로 줄었다.
- **한계.** 끝까지 실행했을 때는 Fast-RUA가 네 건 더 성공했다. 저자들은 평가에 쓴 초기 상태 400개로 개발 중에도 설계를 비교했다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 물체를 들어 올린 다음 어디로 옮길까?

여러 물체를 같은 통에 넣어야 한다. Planner가 물체를 하나 고르고 집어 올릴 program을 작성한다. 실행을 마치면 gripper가 아직 물체를 잡고 있는지 알 수 있고, 통 중심의 위치도 더 정확하게 측정할 수 있다. 물체가 손에 있다면 통 위로 옮길 차례다. 허공에서 gripper를 닫았다면 통의 좌표를 아무리 정확히 알아도 옮길 물체가 없다. Controller는 지금 받은 결과로 어떤 동작이 가능하고 어디로 움직여야 하는지 함께 판단해야 한다. [§§3.1–3.2](https://arxiv.org/pdf/2612.42814v1#page=3)

[Fast-RUA는 planner가 짧은 코드로 tool을 호출하도록 학습한다.](/paper/p/2612.06021/) 이 논문은 그 27B planner를 고정한 채 비교한다. 한 turn에는 program 하나를 실행한다. 그 안에서 여러 번 측정하거나 움직인 다음 영상과 메시지를 한꺼번에 돌려줄 수도 있다. Fast-RUA는 매 turn마다 다음 program을 planner에 요청한다. LazyRUA는 결과가 돌아왔을 때 CPU에서 직접 program을 만들 수 있다. 이때 명령에서 나온 물체와 목적지를 tool로 측정할 대상에 연결할 수 있어야 한다. 예를 들어 같은 선반에서 물체마다 놓을 자리를 따로 정해야 하면 처음부터 끝까지 planner가 맡는다. [§2](https://arxiv.org/pdf/2612.42814v1#page=2) · [§3.2](https://arxiv.org/pdf/2612.42814v1#page=3) · [Table 3](https://arxiv.org/pdf/2612.42814v1#page=5)

Agent가 유지하는 기록은 두 종류다. 측정 기록에는 물체 위치와 측정 후 지난 turn 수, 다른 물체가 차지한 자리, gripper pose와 접촉 여부가 남는다. 나머지 하나는 slot이라고 부르는 벡터 네 개다. 마지막 planner 호출 당시의 문맥과 이후에 돌아온 tool 결과를 담는다. Planner를 부를 때마다 코드를 생성하기 직전에 마지막 layer의 5,120차원 prompt feature를 읽는다. 평균을 빼고 학습 자료에서 구한 주성분 64개에 projection한 다음 각 성분의 크기를 조정하고 값을 −4에서 4 사이로 제한한다. 여기에 affine map과 layer normalization을 적용하면 각각 96차원인 초기 slot 네 개가 나온다. [§3.3, Eq. 3](https://arxiv.org/pdf/2612.42814v1#page=3)

{% assign loop_figure = page.figures[1] %}
{% include paper-figure.html figure=loop_figure lang="ko" %}

### 어떤 program을 직접 실행할 수 있나?

먼저 관측과 grasp를 담당하는 두 routine이 후보를 낸다. 64-unit GRU라는 순환 신경망가 지금까지의 상호작용을 보고 측정에 쓸 tool과 카메라 시점을 고른다. 첫 planner 호출 전에도 wrist view를 요청할 수 있다. 별도의 40-unit GRU는 두 측정값을 함께 보고 물체를 집을 좌표를 예측하고 시도할 만한지 점수를 매긴다. Routine이 후보를 냈더라도 slot을 갱신할 기회가 남아 있으면 controller가 직전 결과를 반영한다. 예를 들어 사진을 한 번 더 찍으면 다음 판단에 새 영상과 촬영 직전의 상황을 함께 쓸 수 있다. [§3.2](https://arxiv.org/pdf/2612.42814v1#page=3) · [Algorithm 1](https://arxiv.org/pdf/2612.42814v1#page=4)

| 입력과 출력 | Program이 결과를 돌려주면 하는 일 |
| --- | --- |
| Action과 feedback token | 실행한 tool 호출과 좌표, 기하 정보, 물체를 잡고 있는지, 허공을 잡았는지, 미끄러졌는지 나타내는 flag를 묶는다. |
| View token | 반환된 첫 영상과 마지막 영상을 각각 채널당 4 × 4개 값으로 pooling한다. |
| Slot 갱신 | 두 token을 각각 96차원으로 바꾸고 slot 네 개와 두 token에 역할별 embedding을 더한다. Feedforward 폭이 192인 4-head Transformer를 매번 같은 가중치로 적용하고 앞쪽 출력 네 개를 정규화해 남긴다. |
| 동작과 변위 | 첫 slot에 softmax head를 적용해 operation 여덟 개의 확률을 얻는다. 두 번째 slot의 tanh head는 정규화한 3차원 변위를 낸다. |

Operation은 defer, inspect, reacquire, transport, lower, release, lift, contact다. Defer를 고르면 이어서 실행할 후보를 내지 않는다. Grasp routine이 제안한 위치에서 gripper를 닫으려면 contact가 가장 높은 확률로 선택되고 그 값이 0.65 이상이어야 한다. 이 예측은 grasp를 시도해도 좋다는 뜻이다. 실제로 들어 올리기 전에는 executor가 하강 결과와 접촉을 확인한다. 허공을 잡았다는 결과가 오면 운반은 막되 물체에 다시 접근할 수는 있다. [Eqs. 4–5와 §3.5](https://arxiv.org/pdf/2612.42814v1#page=4) · [기하 검사](https://arxiv.org/pdf/2612.42814v1#page=5)

두 routine 모두 후보를 내지 않았을 때 controller가 직전 결과를 바탕으로 다음 program을 만드는 일을 논문은 continuation이라고 부른다. 방금 갱신한 slot에서 transport가 0.65 이상의 가장 높은 확률로 선택됐고, 물체를 잡고 있다는 근거와 gripper pose가 있다고 하자. 통 중심을 미터 단위로 잰 값이 (cx, cy)이고 정규화한 변위가 (dx, dy, dz)라면 이동 목표를 (cx + 0.1dx, cy + 0.1dy, 0.2 + 0.2dz)로 계산한다. 단위는 미터다. 수평 좌표는 새로 측정한 중심을 따라간다. 높이는 0.2 m를 기준으로 별도로 정한다. 논문은 전체 좌표계의 원점 위치를 명시하지 않는다. [Eq. 2](https://arxiv.org/pdf/2612.42814v1#page=3)

계산 예시로 dx가 0.5, dy가 0.6이면 중심에서 두 축으로 각각 5 cm와 6 cm 떨어진 곳을 겨냥한다. 수평 거리는 약 7.8 cm가 되어 허용 범위인 7.2 cm를 벗어난다. 이 경우 transport의 확률이 아무리 높아도 planner를 다시 부른다. 목적지를 최근 10 turn 이내에 측정했는지, 목표 지점이 목적지보다 수직으로 적어도 6.5 cm 위에 있는지도 확인한다. 작업 공간을 벗어나거나 가로막힌 이동도 거른다. [§3.5](https://arxiv.org/pdf/2612.42814v1#page=5)

운반에 성공하면 그 program 안에서 통의 위치를 다시 측정한다. 이후 release를 선택하면 방금 측정한 값을 쓸 수 있고, 하강에 성공해야 gripper를 연다. 지시문과 초기 영상으로 시작한 이력에 실행한 program과 반환 결과를 매번 추가한다. Planner를 한 번 부르면 slot을 최대 네 번 갱신할 수 있다. 그 뒤에도 관측 routine은 측정을 더 요청할 수 있다. 검사에 통과한 후보가 없으면 planner가 전체 이력을 읽고 다음 program을 작성하면서 slot을 다시 초기화한다. Task가 끝나거나 허용된 실행량을 다 쓰면 멈추고 simulator가 성공 여부를 판정한다. [§3.2](https://arxiv.org/pdf/2612.42814v1#page=3) · [Algorithm 1](https://arxiv.org/pdf/2612.42814v1#page=4) · [§4.1](https://arxiv.org/pdf/2612.42814v1#page=5)

### Gripper를 9 cm 높여 닫으면 무엇을 배울 수 있나?

{% assign pairs_figure = page.figures[2] %}
{% include paper-figure.html figure=pairs_figure lang="ko" %}

저자들은 gripper를 닫기 직전으로 simulator를 되돌린다. 한 번은 원래대로 잡고 다른 한 번은 9 cm 위에서 닫는다. 고정한 planner에 두 결과를 따로 보여 준다. 둘 다 성공해서 다음 동작으로 똑같이 transport를 골랐다면 두 one-hot label의 차이는 0이다. 그래도 planner가 다음 코드를 쓰기 전에 만든 prompt feature는 달라질 수 있다. 이런 쌍도 학습에 남겨 두면 다음 동작의 이름이 같을 때도 controller가 두 결과의 차이를 배울 수 있다. [§3.4, Fig. 3](https://arxiv.org/pdf/2612.42814v1#page=4)

각 update에서 다음에 실행한 program을 operation label로 바꾸고, template으로 표현할 수 있는 경우 목표 변위도 얻는다. Loss는 class별 가중치를 둔 cross-entropy에 유효한 변위 오차의 2.5배와 slot 네 개로 다음 prompt의 projection을 복원한 오차의 0.5배를 더한다. 각 항은 유효한 위치에서만 평균을 낸다. Class 가중치는 빈도의 제곱근에 반비례하게 정한 뒤 0.55–2.5로 제한한다. 두 회귀 오차는 각각 전환점이 0.12와 1인 smooth L1으로 계산한다. 높이를 바꾼 직후 첫 update에서는 기본 조건의 값에서 높인 조건의 값을 뺀다. 예측한 representation 차이와 실제 차이 사이의 smooth L1 오차에 0.4, 예측 확률 차이와 one-hot label 차이 사이의 제곱 오차에 0.5를 곱해 더한다. 두 갈래 실행과 복원용 head는 학습에만 쓴다. 실행 중에는 후보가 검사를 통과하는지에 따라 replanning을 결정한다. [Eqs. 6–8](https://arxiv.org/pdf/2612.42814v1#page=4)

### 손목 카메라로 한 번 더 확인하면 어떻게 될까?

LIBERO Goal task 2의 11번 초기 상태에서 세 번째 turn에 wrist camera로 depth를 측정하자는 후보가 나왔다. 점수는 0.59였다. 앞서 본 0.65 기준은 continuation과 grasp 승인에 적용한다. 기본 LazyRUA는 이 관측 요청을 받아들였다. 최종적으로 planner를 36번 호출하고 43.3초를 쓴 뒤 실패했다. Confidence cutoff를 0.95로 하나 더 둔 조건에서는 같은 요청을 거절하고 판단을 planner에 넘겼다. 이때는 두 번 호출하고 8.2초 만에 성공했다. 논문에서 확인할 수 있는 것은 선택이 갈린 지점과 최종 결과다. 중간 명령의 전체 목록은 실리지 않았다. [§3.5](https://arxiv.org/pdf/2612.42814v1#page=4) · [§4.5, 추가 cutoff](https://arxiv.org/pdf/2612.42814v1#page=8)

이 한 건에서 35.1초를 아꼈다. 나머지 399건에서는 더 엄격한 조건이 합계 28.9초를 더 썼다. 전체 호출은 47회 늘었고 성공 여부가 달라진 사례는 이 한 건뿐이다. 한 번의 큰 차이가 전체 평균 active time에서는 기본 조건 13.38초와 추가 cutoff 조건 13.37초의 차이로 줄어드는 이유다. [Table 4](https://arxiv.org/pdf/2612.42814v1#page=8)

## 검증 결과

### Planner를 네 번까지 부를 수 있다면 몇 건이나 끝날까?

저자들은 LIBERO의 40개 task마다 초기 상태 열 개를 hash로 맞춰 비교했다. Spatial, Object, Goal, Long에서 각각 100건이다. Simulator가 각 episode의 성공 여부를 판정한다. Agent는 scene view와 wrist view, gripper 상태를 포함한 tool feedback을 받는다. 논문은 접촉 여부가 tool feedback으로 돌아온다고 설명한다. LIBERO에 사용한 팔과 센서의 세부 기종은 명시하지 않았다. 여기서 비교한 실험은 모두 simulation이다. 세 주요 policy는 같은 초기 상태에서 H100 80 GB 한 장을 번갈아 쓰며 고정한 Fast-RUA-27B-RL과 greedy decoding을 공유한다. Warm-up 뒤 실행 순서를 바꾸고 episode마다 prefix cache를 분리했다. [Fig. 1](https://arxiv.org/pdf/2612.42814v1#page=1) · [§4.1과 Table 3](https://arxiv.org/pdf/2612.42814v1#page=5) · [§4.2](https://arxiv.org/pdf/2612.42814v1#page=6)

파라미터 145,899개인 continuation controller의 학습에는 최대 네 번의 update가 들어 있는 구간 5,225개를 썼다. 높이를 바꿔 비교한 355쌍도 포함한다. Task별 초기 상태 0–8번으로 학습하고 9번으로 checkpoint를 골랐다. AdamW로 총 180 epoch을 학습하고 170번째를 채택했다. GRU 두 개는 40–49번에서 별도로 학습했다. 평가에 쓴 11–20번은 저자들이 개발 중 설계를 비교할 때도 사용했고 planner의 기존 학습 범위에도 들어간다. [§§4.1–4.2](https://arxiv.org/pdf/2612.42814v1#page=5)

{% assign budget_figure = page.figures[3] %}
{% include paper-figure.html figure=budget_figure lang="ko" %}

저자들은 이미 실행해 둔 기록에 호출 횟수와 시간 한도를 따로 적용했다. 한도 안에 성공한 건만 세고 실패한 episode도 분모에 남겼다. 네 번 이내에 성공한 건수는 LazyRUA 210/400, Fast-RUA 11/400이었다. 일곱 번까지 허용하면 각각 267건과 222건이었다. 절반을 완료하는 데 필요한 최소 호출은 각각 네 번과 일곱 번이다. 세 번을 더 허용하는 사이 격차가 199건에서 45건으로 줄었다. Active time만 기준으로 보면 202건을 완료하는 데 각각 10.1초와 12.1초가 필요했다. 실행 중 두 policy 모두 이 한도를 알지 못했다. [Fig. 4와 Eq. 10](https://arxiv.org/pdf/2612.42814v1#page=6) · [§4.3](https://arxiv.org/pdf/2612.42814v1#page=7)

| LIBERO simulation · 같은 초기 상태 400개 | 성공 | Episode당 호출 | Planner 시간 | Active time |
| --- | ---: | ---: | ---: | ---: |
| Fast-RUA · 매 turn마다 계획 | 359/400 | 8.99회 | 8.78초 | 15.04초 |
| Local Routines · 관측과 grasp를 직접 처리 | 351/400 | 7.86회 | 7.73초 | 14.20초 |
| Geometry-only · 측정한 위치로 운반과 release도 처리 | 300/400 | 6.91회 | 7.00초 | 13.79초 |
| Static Controller · 매번 초기 slot 사용 | 347/400 | 6.76회 | 7.21초 | 13.59초 |
| LazyRUA · 갱신한 slot을 다음 turn에 전달 | 355/400 | 6.62회 | 7.06초 | 13.38초 |

평균에는 실패도 포함한다. Active time은 planner 시간에 state 추출, local inference, 인식과 simulator에서의 실행까지 더한 값이다. Planner를 한 번 부를 때 걸린 시간은 오히려 0.98초에서 1.07초로 늘었다. 전체 호출은 3,594회에서 2,647회로 줄었다. LazyRUA가 직접 실행한 program 1,021건은 관측 387건, grasp 시도 138건, 앞선 결과에 따른 continuation 496건이다. 전체 실행이 74 turn 늘어 실제로 줄어든 호출은 947회다. 둘 다 성공한 355건만 보면 평균 active time은 12.86초에서 10.86초로 줄었다. [Tables 1–2](https://arxiv.org/pdf/2612.42814v1#page=5) · [Eq. 9](https://arxiv.org/pdf/2612.42814v1#page=6) · [Table 4](https://arxiv.org/pdf/2612.42814v1#page=8)

41건에서는 둘 다 실패했다. 남은 네 건은 Fast-RUA만 성공했고 Goal과 Long에서 두 건씩이었다. Success rate는 89.75%에서 88.75%로 1%p 낮아졌다. Suite별로 task를 다시 뽑되 같은 task의 초기 상태와 두 policy의 결과를 묶어 10,000회 bootstrap한 결과, 차이의 95% 구간은 −2.25에서 0.00%p였다. 이 구간은 지금의 모델과 실행 설정을 유지할 때 task 구성에 따른 변동을 나타낸다. [Table 2](https://arxiv.org/pdf/2612.42814v1#page=5) · [§4.3](https://arxiv.org/pdf/2612.42814v1#page=7)

### 어느 결정에서 차이가 났나?

Local Routines에서는 planner의 정보를 사용한 grasp 승인과 continuation을 모두 뺐다. 둘을 함께 복원하자 호출이 496회 줄고 일곱 건을 새로 성공한 대신 세 건을 잃었다. 호출 감소량과 continuation 실행 건수가 우연히 같지만 이 비교에서는 두 조건이 한꺼번에 바뀐다. Geometry-only는 물체를 잡은 뒤 측정한 위치를 기준으로 운반과 release까지 허용한다. Object에서는 LazyRUA보다 32회 적게 호출하고도 두 방식 모두 100/100건에 성공했다. 네 suite를 합치면 Geometry-only가 episode당 planner에 쓴 시간은 0.06초 짧아도 active time은 0.41초 길었다. [§4.5, Table 4](https://arxiv.org/pdf/2612.42814v1#page=8)

Static은 같은 초기 상태, 모델 용량, template, 실행 검사를 사용해 따로 학습했다. 최신 feedback과 측정 기록, 두 routine의 이력은 유지하고 매 update마다 처음 만든 slot을 넣었다. LazyRUA가 Fast-RUA보다 줄인 947회 가운데 889회는 Static도 줄였다. 갱신한 slot을 다음 turn에 전달하면서 추가로 줄어든 호출은 58회였고 성공은 여덟 건 늘었다. [§4.1](https://arxiv.org/pdf/2612.42814v1#page=5) · [§4.5](https://arxiv.org/pdf/2612.42814v1#page=8)

Goal task 4 하나가 추가 성공 여덟 건 중 일곱 건과 추가로 줄어든 호출 58회 중 56회를 차지했다. 초기 상태 열 개에서 두 controller가 처음 세 번 실행한 program은 각각 같았다. 네 번째에도 같은 motion template을 썼지만 목표 위치가 달라졌다. LazyRUA만 성공한 일곱 건에서는 목표 지점이 Static보다 14.8–31.4 mm 높았다. 수평 방향 offset도 달라져 높이만의 효과를 분리할 수는 없다. Static은 이 일곱 건에서 매번 300 control step을 소진했다. 이 task 전체에서 LazyRUA는 총 24회 호출해 9/10건, Static은 총 80회 호출해 2/10건에 성공했다. [§4.4](https://arxiv.org/pdf/2612.42814v1#page=7) · [§4.5](https://arxiv.org/pdf/2612.42814v1#page=8)

같은 task의 15번 초기 상태에서 Fast-RUA는 여섯 turn 만에 성공했다. LazyRUA는 열한 turn 중 네 번을 직접 처리했지만 일곱 번이나 planner를 불렀고 결국 실패했다. Long에서는 직접 처리할 기회도 드물어 100건 중 65건에서는 그런 turn이 한 번도 없었다. Long task 1의 17번 초기 상태에서 두 policy는 아홉 번째 program까지 같았고 그 뒤 LazyRUA가 운반을 직접 맡았다. 최종 호출은 양쪽 모두 17회였다. Fast-RUA는 408 control step 만에 완료했고 LazyRUA는 520 step을 다 쓰고도 실패했다. [§4.4, Goal](https://arxiv.org/pdf/2612.42814v1#page=7) · [§4.4, Long](https://arxiv.org/pdf/2612.42814v1#page=8)

별도의 SO-101 simulation 예시에서도 동작 개수만으로 호출을 얼마나 아낄 수 있는지 짐작하기 어렵다. 13개 task에서 program 39개를 모두 planner가 생성했다. 하노이 탑에서는 program 하나가 일곱 번의 이동을 전부 지시해 중간에 생략할 호출이 없었다. 이 예시의 재생 시간은 기록한 판단 시간에 미리 작성한 동작의 시간을 더한 값이다. [Fig. 5와 §4.4](https://arxiv.org/pdf/2612.42814v1#page=7)

## 추가 분석

목적지를 반복해 측정하는 로봇이라면 필자는 측정한 좌표와 물체를 옮겨도 된다는 판단을 따로 관리하고, 직접 처리한 결정마다 이후 몇 turn이 더 필요했는지도 기록하겠다. [Eq. 9](https://arxiv.org/pdf/2612.42814v1#page=6)

**한계(저자).** 실행 검사는 다음 동작이 가능한지만 판별한다. 학습 쌍에서는 gripper를 닫는 높이만 바꿨다. 물체가 가려지거나 위치가 바뀌었을 때의 반응은 아직 확인되지 않았다. [§5](https://arxiv.org/pdf/2612.42814v1#page=8)

**확인 제안.** 새 초기 상태에서 물체를 집은 뒤 목적지를 옮기고 두 방식에 같은 측정값을 준다. 운반을 직접 처리한 경우와 planner를 다시 부른 경우의 배치 성공 건수, 복구에 든 turn 수, 완료 시간을 비교한다.

### 관련 논문

- [FlashRUA가 허공을 잡았을 때 대기 중인 lift를 중단하는 방법](/paper/p/2612.13580/)
- [SpecRUA가 들어 올리는 동안 바구니 측정을 준비하고 이동 결정은 원격 모델에 맡기는 방법](/paper/p/2612.14929/)
- [Robo-Pi가 병을 옆으로 옮기기 전에 gripper를 따라 올라왔는지 확인하는 방법](/paper/p/2612.38661/)
