---
layout: paper-brief
nav_exclude: true
section: paper
title: "TaskJev: Streaming Execution Monitoring for Hierarchical Robotic Agents"
description: "When should a slipped grasp trigger replanning? TaskJev raised success on an AgileX Piper from 12/90 to 19/90. Only successful trials entered its timing comparison."
paper_id: "arxiv:2612.50648"
permalink: /paper/p/2612.50648/
comment_id: "paper-2612.50648"
date: 2027-01-01
published_on: 2026-12-31
language: en
comments: true
authors: ["Jingqiu Wu", "Lei Yao", "Yirui Zhou", "Lap-Pui Chau", "Yi Wang"]
affiliations: ["The Hong Kong Polytechnic University", "China Telecom Singapore Innovation Research Institute"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.50648v1
aliases: ["TaskJev", "Streaming Execution Monitoring"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.50648v1
summary: "TaskJev lets a robot retry a grasp while it waits for a second sign of trouble before calling the planner. On an AgileX Piper, the agent completed 19 of 90 tasks with TaskJev and 12 of 90 with periodic checks by the planner."
summary_ko: "TaskJev는 파지 실패 징후가 한 번 더 나타나는지 확인하는 동안 로봇이 스스로 다시 잡을 기회를 준다. AgileX Piper에서 planner가 주기적으로 확인할 때는 90회 중 12회, TaskJev가 개입 시점을 정할 때는 19회 성공했다."
paper_format: method
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.robot-learning, topic.robot-manipulation, topic.failure-detection, contribution.method, contribution.model, contribution.system, system.hierarchical-policy, role.verifier, agent.subgoal-planning, agent.replanning, agent.failure-recovery, goal.control-responsiveness, goal.compute-efficiency, goal.success-improvement]
featured_tags: [topic.agentic-robotics, topic.failure-detection, execution.event-triggered-control, acceleration.caching, evalenv.real-robot]
conditions:
  - label: "TaskJev · Qwen3.5-4B and OmniJev categorical MSO head · three states or binary completion on episode prefixes"
    source: "§§III-B–C and IV-A, Fig. 2 and Table I, pp. 3–4"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, role.verifier, taskgen.classification, learning.supervised-learning, adapt.architecture-reuse, adapt.frozen-backbone, adapt.head-only-tuning, adapt.lora, trainstage.fine-tuning, traincoverage.multi-task-training, acceleration.caching, modality.language, resourcerole.fine-tuning-source, dataunit.episode, dataunit.video-clip, split.episode-split, annotation.success-label, annotation.language-instruction, metric.sample-count]
    sensors:
      - [modality.rgb, use.verifier-input, stage.training-and-inference]
  - label: "Simulation · shared Qwen-3.8-Max planner and π0.5 action chunks at 15 Hz across seven monitors"
    source: "§IV-B.1, pp. 4–6, Table II"
    tags: [modelname.qwen, modelname.pi0-5, family.vlm, family.vla, role.planner, role.executor, execution.action-chunking, execution.closed-loop, evalenv.simulation, scenario.long-horizon, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, metric.policy-frequency]
  - label: "RoboVoLo in Isaac Sim · TaskJev at 1 Hz · 12 tasks × 20 trials with full success and partial credit"
    source: "§IV-B, Fig. 4 and Table II, pp. 4–6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, sim.isaac-sim, acceleration.caching, execution.event-triggered-control, execution.closed-loop, protocol.closed-loop-rollout, scenario.tabletop, scenario.multi-stage, task.pick-and-place, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.cycle-time]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "LIBERO-10 · TaskJev at 1 Hz · 10 tasks × 30 trials with full success"
    source: "§IV-B, Table II, pp. 4–6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, bench.libero, acceleration.caching, execution.event-triggered-control, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "RoboCerebra · TaskJev at 1 Hz · 10 cases × 30 trials with partial credit"
    source: "§IV-B, Table II, pp. 4–6"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, evalenv.simulation, acceleration.caching, execution.event-triggered-control, execution.closed-loop, protocol.closed-loop-rollout, scenario.multi-stage, evalcoverage.multi-task-evaluation, metric.task-score, metric.cycle-time]
    sensors:
      - [modality.rgb, origin.simulated, use.verifier-input, stage.inference-only]
  - label: "RoboVoLo and LIBERO-10 · periodic Qwen-3.8-Max checks at intervals of at least 80 control steps"
    source: "§IV-B.1–3 and Table II, pp. 4–6"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, role.verifier, evalenv.simulation, bench.libero, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.matched-baseline, metric.success-rate, metric.cycle-time]
  - label: "RoboCerebra · periodic Qwen-3.8-Max checks · partial-credit score"
    source: "§IV-B.1–3 and Table II, pp. 4–6"
    tags: [methodrole.baseline, modelname.qwen, family.vlm, role.verifier, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, probe.matched-baseline, metric.task-score, metric.cycle-time]
  - label: "RoboVoLo, LIBERO-10 and RoboCerebra · TaskJev with full re-encoding at the same sampling rate and warm-up"
    source: "§IV-B.1 and §IV-B.3, Table II, pp. 4–6"
    tags: [methodrole.ablation, modelname.qwen, family.vlm, role.verifier, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, probe.controlled-ablation, metric.cycle-time]
  - label: "Simulation · autoregressive Qwen3.5-4B-SFT verifier at 1 Hz after the same three-second warm-up"
    source: "§IV-B.1, Table II, pp. 4–6"
    tags: [methodrole.ablation, modelname.qwen, family.vlm, role.verifier, mechanism.autoregression, trainstage.fine-tuning, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, metric.cycle-time]
  - label: "Simulation · alternative monitors Robometer, SAFE and Valen-4B with the same planner"
    source: "§IV-B.1, Table II, pp. 4–6"
    tags: [methodrole.baseline, role.verifier, evalenv.simulation, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.cycle-time]
  - label: "One RTX 5090 · same sampled video with persistent cache versus full history re-encoding"
    source: "§IV-B.3 and Fig. 5a–b, pp. 5–6"
    tags: [methodrole.ablation, evalenv.offline-replay, protocol.offline-evaluation, probe.controlled-ablation, ablation.data-matched, dataunit.video-clip, acceleration.caching, goal.inference-acceleration, metric.memory-footprint, metric.latency]
  - label: "LIBERO-10 · frame-level success and failure ranking against hand-labeled timestamps"
    source: "§IV-B.3 and Fig. 5c–d, pp. 5–6"
    tags: [evalenv.offline-replay, bench.libero, datasource.simulation-data, dataunit.frame, collectionmethod.policy-rollouts, collectionmethod.human-annotation, annotation.success-label, protocol.offline-evaluation, taskgen.classification]
  - label: "AgileX Piper · TaskJev with Piper-adapted π0.5 and Qwen-3.8-Max · three basket tasks × 30 trials"
    source: "§IV-C, Table III and Fig. 6, pp. 6–7"
    base_model: modelname.qwen
    tags: [methodrole.proposed-method, family.vlm, lineage.vlm, family.vla, modelname.pi0-5, role.verifier, evalenv.real-robot, armcount.single-arm, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, task.regrasping, acceleration.caching, execution.closed-loop, execution.event-triggered-control, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, metric.success-rate, metric.cycle-time]
    sensors:
      - [modality.rgb, origin.measured, use.verifier-input, stage.inference-only]
  - label: "AgileX Piper · periodic Qwen-3.8-Max monitoring with the same Piper-adapted π0.5 · three basket tasks × 30 trials"
    source: "§IV-C and Table III, pp. 6–7"
    tags: [methodrole.baseline, family.vlm, modelname.qwen, family.vla, modelname.pi0-5, evalenv.real-robot, armcount.single-arm, scenario.tabletop, scenario.multi-stage, task.grasping, task.pick-and-place, execution.closed-loop, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, probe.matched-baseline, metric.success-rate, metric.cycle-time]
figures:
  - image: /paper/p/2612.50648/images/piper-baskets.png
    alt:
      en: "AgileX Piper drops a banana, recovers and misses an eggplant. Another sequence shows an apple and bread reaching their baskets."
      ko: "AgileX Piper가 바나나를 놓쳤다가 다시 옮기고 가지를 잡는 데 실패한 장면. 아래는 사과와 빵을 분류하는 별도 장면."
    caption:
      en: "Follow the colored strip under the upper row. Pale red marks trouble with the banana. A green line follows its placement and a red line marks intervention on the eggplant. The lower row shows two confirmed placements."
      ko: "윗줄 사진 아래 띠를 따라가자. 바나나를 놓칠 때 연한 빨강이 나타나고 바구니에 넣자 초록 선이 찍힌다. 가지를 잡지 못했을 때는 빨간 선이 개입을 표시한다. 아랫줄은 두 물건 모두 배치를 확인한 사례다."
    locator: "Fig. 6 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.50648v1#page=7
  - image: /paper/p/2612.50648/images/streaming-monitor.png
    alt:
      en: "An observation updates the Qwen cache. The active goal and timestamp enter the scoring head through three candidate branches."
      ko: "관측으로 Qwen cache를 갱신하고 현재 목표와 시각을 세 후보의 점수 계산에 사용하는 TaskJev 구조."
    caption:
      en: "Read from the camera frames across the top to the cache, then back along the lower arrows to the three scores. The planner on the left handles confirmed transitions while the policy keeps acting during Wait."
      ko: "위쪽은 frame이 cache에 쌓이는 방향, 아래쪽은 세 점수가 만들어지는 방향이다. Wait 동안에는 policy가 계속 움직이고 전환이 확정되면 왼쪽의 planner가 처리한다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.50648v1#page=3
  - image: /paper/p/2612.50648/images/latency-and-roc.png
    alt:
      en: "Peak GPU memory, time per check and two ROC curves for success and failure judgments in simulation."
      ko: "GPU memory 최댓값과 판정 시간, simulation에서 성공과 실패를 판정한 ROC 곡선 두 개."
    caption:
      en: "Compare red with gray as history grows. The memory axis in (a) extends to 256 seconds of context and the timing axis in (b) to 128 seconds. Panels (c) and (d) rank individual frames from LIBERO-10."
      ko: "이력이 길어질 때 빨강과 회색이 벌어지는 정도를 보자. (a)의 memory 그래프는 256초, (b)의 시간 그래프는 128초까지다. (c)와 (d)는 LIBERO-10의 개별 frame에 매긴 점수를 평가한다."
    locator: "Fig. 5 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.50648v1#page=5
---

## At a Glance

- **Problem.** A robot that pauses to ask its planner about every missed grasp can interrupt a useful retry. Checking infrequently can leave the arm trying an approach that has already failed.
- **Contribution.** TaskJev watches the active subgoal locally. The vision-language model (VLM) plans the work, reviews transitions and handles recovery.
- **Novelty.** A single pass scores Wait, Success and Failure from recent images and compressed history. The same transition has to persist over two checks before it interrupts the policy.
- **Evidence.** With a fixed planner and action policy on an AgileX Piper, replacing periodic VLM checks with TaskJev raised complete successes from 12/90 to 19/90, a gain of 7.78 percentage points.
- **Limitation.** Only completed runs entered the hardware timing and call averages. The cost of operating the arm through all 90 attempts per condition remains open.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### The banana slips. Who gets the next move?

In the top row of [Fig. 6](https://arxiv.org/pdf/2612.50648v1#page=7), the AgileX Piper has to move alternate items from a row into a yellow basket. Watch the gripper as it tries to pick up the banana. The fruit slips. A patch of red appears under the images. By the frame at 50 seconds the banana has reached the basket, and the strip ends in a green line. Later the arm closes on the eggplant without securing it. This time the red strip ends in a red line. The two marks tell us which decisions the monitor passed up to the planner.

The planner in this VoLo-based system starts with the task and the scene and writes an ordered list of subgoals. The vision-language-action policy π0.5 gets the active instruction, such as placing the banana in the basket, and visual observations. It chooses how to move the arm. TaskJev sees the active instruction and a growing sequence of RGB frames, each timestamped from the start of that subgoal. Its job is to decide when to give the planner another turn. The policy can keep trying while the monitor waits for evidence. [Fig. 1](https://arxiv.org/pdf/2612.50648v1#page=1) · [§III-A and Eq. 2](https://arxiv.org/pdf/2612.50648v1#page=3)

The controller in [Eq. 1](https://arxiv.org/pdf/2612.50648v1#page=3) tests Success and Failure separately. Starting at check index three, it takes the smaller of the last two scores for each event and compares it with the threshold. If neither qualifies, the policy continues, even when Failure has the largest score on the latest image. In simulation, checks run once per second after a three-second warm-up and the threshold is 0.8. Since the three probabilities sum to one, only one of the two events can qualify. [§IV-B.1](https://arxiv.org/pdf/2612.50648v1#page=4)

Take two illustrative Failure scores, 0.82 and 0.78, at eligible checks. Their average reaches 0.8, but their minimum is 0.78. The arm keeps moving. If the next two scores are 0.86 and 0.81, the first still shares a pair with 0.78. Only the second completes a qualifying pair. At 1 Hz, waiting for that second high score adds a sampling interval even if computation is instantaneous. The paper gives qualitative judgments for the physical arm and specifies these scheduling details in the simulation protocol. It supplies no numerical score trace for the banana.

The banana slip raised a transient warning and the policy recovered before a failure intervention. Once placement earned a confirmed Success, the controller stopped the active policy and asked the VLM to check whether it could remove the banana subgoal and advance. The missed eggplant grasp triggered a Failure intervention and handed replanning to the VLM. The figure labels the whole run a failure and leaves the subsequent recovery commands unspecified. On the lower row, the arm sorts a red apple into the left basket and yellow bread into the right one. Two placements earn two separate confirmations. When the list empties, the VLM makes a final check of the whole task. [§III-A](https://arxiv.org/pdf/2612.50648v1#page=3) · [Fig. 6](https://arxiv.org/pdf/2612.50648v1#page=7)

The timing of that review is a design choice. In [FMSA’s simulated milk-carton transfer, a fresh camera view cleared a second alarm](/paper/p/2612.26338/) after the code executor had already paused. TaskJev gives the active policy time to resolve a transient warning before the pause. These examples illustrate two places to check the evidence. They use different robots and tasks.

### What carries over to the next check?

{% assign monitor = page.figures[1] %}
{% include paper-figure.html figure=monitor lang="en" %}

Every new frame updates a persistent cache in Qwen3.5-4B. Fixed-size recurrent states S compress earlier observations. Short convolutional states C retain local context. The attention keys and values K and V preserve detail for the most recent 8,192 tokens. That cap counts tokens, so it gives no fixed number of seconds of detailed video. As the hand returns to the banana, the model can process the new view while carrying information about earlier attempts. [§III-B and Fig. 2](https://arxiv.org/pdf/2612.50648v1#page=3) · [§IV-A.1](https://arxiv.org/pdf/2612.50648v1#page=4)

At a check, the model reads the subgoal and elapsed time using temporary copies of this cache. Each of the three options has a representation at its closing marker and a six-number summary of language-model log probabilities. The MSO scoring head from OmniJev combines these features with a shared query representation to give each option one logit. A softmax turns the three logits into a distribution. The next frame updates the persistent observation state. The candidate branches have finished their work, with no free-form answer to store or parse. [§III-B](https://arxiv.org/pdf/2612.50648v1#page=3)

That shared distribution matters for training. [Glancer asks separate binary questions about completion and visible trouble](/paper/p/2612.24607/) over short windows of recent frames. TaskJev can take a label that only says the motion is incomplete and assign its probability to the sum of two options. The label leaves open whether the right response is to wait or to call for help.

### Where the distinction between waiting and failing comes from

A single execution supplies several training examples. The first five seconds of a video form one prefix and the first eight seconds form another. Each asks what the controller should know by that point. All prefixes from an episode stay in the same split. The authors count 65,899 training queries, 3,442 validation queries and 3,667 test queries. Counting each query as a separate robot run would overstate the data available. [§IV-A.2 and Table I](https://arxiv.org/pdf/2612.50648v1#page=4)

| Source | Training queries | What the label tells the verifier |
| --- | ---: | --- |
| AgiBot IL | 55,777 | Intermediate states of successful runs teach Wait. The instant before human takeover teaches Failure. Completion teaches Success. Uncertain intervention timing permits binary labels. |
| RoboReward | 6,688 | Only level five of five counts as complete. A nearly finished level-four clip still teaches incompletion. |
| REASSEMBLE | 3,434 | Insertion, removal and placement stages provide language subgoals and annotated outcomes at the stage level. |

With a three-way label the training target is the probability of the named option. A binary positive targets p(Success), and a binary negative targets p(Wait) + p(Failure). For example, a pair of predictions with the same 0.1 success probability gives the same 0.9 to incompletion even if one favors waiting and the other favors intervention. A timed takeover can distinguish those predictions. The paper describes the target probabilities and leaves the precise loss reduction unspecified. [§III-C](https://arxiv.org/pdf/2612.50648v1#page=3)

The team starts with the OmniJev head and low-rank adaptation (LoRA) weights. It trains only the head for three epochs, then updates the adapter and head together for two more at an effective global batch size of 32. The original backbone weights and vision encoder stay frozen throughout. At deployment the learned model supplies the scores and the controller applies the persistence rule. [§IV-A.3](https://arxiv.org/pdf/2612.50648v1#page=4)

## Evidence

### How seven more completions became a 58.3% improvement

On the physical Piper, both agents used Qwen-3.8-Max as planner and the same Piper-adapted π0.5 policy. The monitors differed. The authors ran each of three basket tasks 30 times per condition. A person judged the final scene on video against criteria set for each task. For the fruit task the robot first had to gather all fruit into the left basket and then move the fruit originally in the middle to the right basket. Knowing where the fruit ended up is only useful with a record of which one started in the middle. The monitor consumes RGB history. The hardware section leaves camera mounting and gripper specifications open. [§IV-C](https://arxiv.org/pdf/2612.50648v1#page=6)

| AgileX Piper · periodic monitoring → TaskJev | Full successes | Mean seconds on successes | Mean VLM calls per success |
| --- | ---: | ---: | ---: |
| Alternate items | 5/30 → 9/30 | 129.20 → 87.33 | 6.60 → 3.89 |
| Sort by example | 4/30 → 6/30 | 210.75 → 100.50 | 6.25 → 3.50 |
| Original middle fruit | 3/30 → 4/30 | 415.33 → 328.50 | 11.00 → 7.75 |
| All three tasks | 12/90 → 19/90 | 227.92 → 142.26 | 7.58 → 4.58 |

Four of the seven additional completions came from the alternate-item task. Dividing seven by the original twelve gives the relative gain of 58.3% reported in the abstract. Dividing seven by the 90 attempts per condition gives the absolute increase of 7.78 percentage points, from 13.33% to 21.11%. Both success rates include every attempt. [Table III](https://arxiv.org/pdf/2612.50648v1#page=7)

The timing comparison includes 12 successful episodes under periodic monitoring and 19 under TaskJev. The slowest task, moving the original middle fruit, accounts for three of the twelve runs in the first mean and four of the nineteen in the second. The mean falls within every task as well, so the change in task mix alone cannot explain the decline. Which attempts succeeded within each task can still change. Durations and calls for the other 78 and 71 attempts are missing from these averages. A budget for running all 90 attempts would have to include those failures too. [§IV-C.2](https://arxiv.org/pdf/2612.50648v1#page=6)

### Does the cache account for the higher success rate?

Simulation provides a third condition. Keep TaskJev, the 1 Hz sampling rate and the three-second warm-up, and encode the entire history again at every check. All seven configurations share Qwen-3.8-Max for planning and recovery and π0.5 executing action chunks at 15 Hz. The periodic baseline queries the VLM at intervals of at least 80 control steps. The other monitors are Robometer, SAFE, Valen-4B and an autoregressively fine-tuned Qwen3.5-4B. [§IV-B.1](https://arxiv.org/pdf/2612.50648v1#page=4) · [Table II](https://arxiv.org/pdf/2612.50648v1#page=5)

| Simulation · episodes per configuration | Periodic VLM | TaskJev streaming | TaskJev full history |
| --- | ---: | ---: | ---: |
| RoboVoLo in Isaac Sim · 12 × 20 · complete | 24.17% | 28.75% | 29.58% |
| Same 240 episodes · partial credit included | 42.34% | 50.02% | 50.00% |
| LIBERO-10 · 10 × 30 · complete | 84.33% | 90.67% | 91.33% |
| RoboCerebra · 10 × 30 · partial credit included | 75.7% | 77.6% | 78.0% |

On LIBERO-10 the percentages correspond to 253, 272 and 274 completions out of 300. Switching from periodic checks to streaming TaskJev yielded 19 more successes, about 6.33 percentage points by count. Full re-encoding produced two more completions than streaming. RoboVoLo shows the same two-run difference in complete success, 69 versus 71 out of 240, even though streaming leads by 0.02 points when partial credit counts. The RoboCerebra row gives no complete-success count. The clearest benefit of compression emerges when timing a single judgment. [Table II and Fig. 4](https://arxiv.org/pdf/2612.50648v1#page=5)

{% assign efficiency = page.figures[2] %}
{% include paper-figure.html figure=efficiency lang="en" %}

When the authors replayed the same sampled video on one RTX 5090, a check near 128 seconds of context took about 0.18 seconds with streaming and 1.99 seconds with full re-encoding. Only the first fits inside a one-second sampling interval on that trace. At 256 seconds of context peak memory was 12.41 versus 15.89 GiB. Separately, the authors labeled success and failure times in sampled LIBERO-10 footage. TaskJev ranked individual frames with an area under the ROC curve of 0.873 for success and 0.868 for failure. Robometer reached 0.878 on success and SAFE reached 0.878 on failure. These rankings across thresholds leave open how often two high scores arrive in time to help. [Fig. 5](https://arxiv.org/pdf/2612.50648v1#page=5) · [§IV-B.3](https://arxiv.org/pdf/2612.50648v1#page=6)

For successful LIBERO-10 episodes, mean simulated time fell from 13.25 to 12.65 seconds with TaskJev while elapsed time fell from 38.32 to 22.64 seconds. Full re-encoding averaged 22.12 seconds elapsed on those short tasks. Simulation counts VLM calls per simulated minute across all logged runs. From periodic checks to streaming TaskJev that rate fell from 7.22 to 5.31 on RoboVoLo, 14.55 to 7.84 on LIBERO-10 and 7.80 to 3.25 on RoboCerebra. Those rates use a different clock and population from the Piper counts. [§IV-B.2–3](https://arxiv.org/pdf/2612.50648v1#page=6)

## Further Analysis

I would keep the distinction between a momentary warning and permission to interrupt a grasp. [ReSET branches from the same simulated alarm state](/paper/p/2612.24820/) to measure how often intervention saves a run or spoils a viable plan, a useful comparison for the banana example.

**Limitation (authors).** The authors identify a modest gain on RoboCerebra and some loss of performance when compressing long histories. [§V](https://arxiv.org/pdf/2612.50648v1#page=6)

**Proposed check.** Save the simulator state at the first high Failure score, compare immediate intervention with waiting for confirmation under equal remaining action budgets, and count both rescues and lost successes.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 파지가 한 번 어긋날 때마다 로봇을 세워 planner에게 물으면 스스로 다시 잡을 기회를 잃는다. 반대로 확인 간격이 길면 이미 실패한 동작을 오래 반복할 수 있다.
- **기여.** TaskJev가 현재 subgoal의 진행 상황을 로컬에서 지켜본다. 상위 vision-language model(VLM)은 계획을 세우고 단계 전환을 검토하며 실패했을 때 복구를 맡는다.
- **Novelty.** 최근 영상과 압축한 과거 이력을 함께 읽고 한 번의 forward pass로 Wait, Success, Failure에 점수를 매긴다. 같은 전환 신호가 두 번 연속 나타나야 policy를 멈춘다.
- **검증.** AgileX Piper에서 planner와 동작 policy를 고정하고 주기적 VLM 확인을 TaskJev로 바꾸자 전체 과제 성공이 12/90에서 19/90으로 늘었다. 성공률 차이는 7.78%p다.
- **한계.** 실물에서 시간과 호출 수를 평균 낼 때 성공한 시행만 포함했다. 조건별로 90회를 모두 실행하는 데 든 비용은 알 수 없다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 바나나를 놓친 다음 동작은 누가 정하는가?

[Fig. 6](https://arxiv.org/pdf/2612.50648v1#page=7) 윗줄에서 AgileX Piper가 일렬로 놓인 물건을 하나씩 건너뛰며 노란 바구니에 옮긴다. Gripper가 바나나를 잡으려는 순간 과일이 미끄러지고 사진 아래 띠에 옅은 빨강이 번진다. 그런데 50초 장면에서는 이미 바나나가 바구니에 들어갔고 띠에 초록색 세로선이 생겼다. 뒤이어 로봇이 가지를 잡지 못하자 이번에는 빨간색 세로선이 찍힌다. 두 세로선을 보면 monitor가 어느 순간에 판단을 상위 planner로 넘겼는지 알 수 있다.

VoLo를 바탕으로 만든 이 시스템에서 planner는 전체 지시와 장면을 받아 순서대로 달성할 작은 목표인 subgoal 목록을 만든다. Vision-language-action policy인 π0.5는 바나나를 바구니에 넣으라는 현재 지시와 시각 관측을 받아 팔을 어떻게 움직일지 정한다. TaskJev도 현재 지시를 읽는다. 동시에 RGB frame을 차례로 받는다. 각 frame에는 해당 subgoal을 시작한 뒤 흐른 시간이 표시된다. TaskJev가 결정할 일은 언제 planner에게 다시 판단을 맡길지다. 판단할 근거가 더 모일 때까지 policy는 계속 시도할 수 있다. [Fig. 1](https://arxiv.org/pdf/2612.50648v1#page=1) · [§III-A와 Eq. 2](https://arxiv.org/pdf/2612.50648v1#page=3)

[Eq. 1](https://arxiv.org/pdf/2612.50648v1#page=3)에서 controller는 Success와 Failure를 따로 검사한다. 확인 순번 k가 3 이상이면 각 사건에 대해 가장 최근 두 번의 점수 중 작은 값을 임계값과 비교한다. 어느 쪽도 임계값에 도달하지 못하면 이번 화면에서 Failure 점수가 가장 높았어도 policy가 계속 움직인다. Simulation에서는 3초간 준비한 뒤 1초마다 확인하고 임계값을 0.8로 정했다. 세 확률의 합이 1이므로 두 사건이 동시에 임계값에 도달할 수 없다. [§IV-B.1](https://arxiv.org/pdf/2612.50648v1#page=4)

전환을 판정할 수 있는 시점에 Failure가 두 번 연속 0.82, 0.78로 나왔다고 가정하자. 두 점수의 평균은 0.8이지만 최솟값은 0.78이어서 팔이 계속 움직인다. 그 뒤에 0.86, 0.81이 나온다면 0.86을 받는 순간에는 직전 0.78과 짝을 짓는다. 0.81이 나와야 두 값이 모두 기준을 충족한다. 1 Hz로 확인할 때는 계산이 순식간에 끝나도 높은 점수가 한 번 더 나오는지 확인하는 데 한 주기가 필요하다. 여기 든 네 숫자는 계산 예시다. 원문은 확인 주기와 임계값을 simulation 설정에서 설명하고 실물 바나나 사례에는 시점별 확률을 공개하지 않았다.

바나나를 놓쳤을 때는 실패 징후가 잠깐 나타났고 개입이 확정되기 전에 policy가 파지를 회복했다. 바나나를 바구니에 넣어 Success가 확정되자 controller가 진행 중인 policy를 멈췄다. 이제 VLM이 이 subgoal을 목록에서 지우고 다음으로 넘어가도 되는지 확인한다. 가지를 잡지 못했을 때는 Failure가 확정돼 VLM이 다시 계획을 세울 차례가 됐다. 그림은 이 시행 전체를 실패로 표시하고 그 뒤에 어떤 복구 명령을 내렸는지는 보여주지 않는다. 아랫줄은 빨간 사과를 왼쪽 바구니에 넣고 노란 빵을 오른쪽에 넣는 분류 과제다. 두 물건의 배치를 각각 한 번씩 확인했다. 목록이 비면 VLM이 전체 지시를 이뤘는지 마지막으로 검사한다. [§III-A](https://arxiv.org/pdf/2612.50648v1#page=3) · [Fig. 6](https://arxiv.org/pdf/2612.50648v1#page=7)

언제 다시 확인하느냐에 따라 로봇을 멈추는 시점도 달라진다. [FMSA가 simulation에서 우유팩을 옮길 때는 두 번째 경보가 울려 실행을 멈춘 뒤 새 카메라 영상으로 파지를 확인했다](/paper/p/2612.26338/). TaskJev는 멈추기 전에 policy가 일시적인 문제를 스스로 해결할 시간을 준다. 서로 다른 로봇과 과제에서 근거를 한 번 더 확인할 수 있는 두 시점을 보여주는 사례다.

### 다음 판정까지 어떤 정보를 남기는가?

{% assign monitor = page.figures[1] %}
{% include paper-figure.html figure=monitor lang="ko" %}

새 frame이 들어올 때마다 Qwen3.5-4B가 다음 판정에도 쓸 cache를 갱신한다. 크기가 고정된 recurrent state S에 과거 관측을 압축하고, 짧은 구간의 convolution state C에 국소적인 문맥을 보관한다. Attention의 key와 value인 K와 V는 최근 8,192개 token의 세부 정보를 유지한다. 길이의 단위가 token이므로 몇 초 분량의 영상이 남는지는 이 숫자만으로 알 수 없다. 손이 다시 바나나로 향할 때 모델은 앞선 시도에 관한 정보를 유지한 채 새 장면을 처리할 수 있다. [§III-B와 Fig. 2](https://arxiv.org/pdf/2612.50648v1#page=3) · [§IV-A.1](https://arxiv.org/pdf/2612.50648v1#page=4)

판정 시점에는 이 cache를 임시로 복사해 현재 subgoal과 경과 시간을 읽는다. 세 후보 각각에 대해 후보의 끝을 표시하는 token의 표현과 언어 모델의 log probability를 여섯 숫자로 요약한 feature를 얻는다. OmniJev에서 가져온 MSO head가 두 입력과 공통 질문의 표현을 함께 받아 후보마다 logit 하나를 출력한다. 세 logit에 softmax를 적용하면 세 행동의 확률이 된다. 다음 frame이 오면 원래 관측을 저장하던 cache를 갱신한다. 후보별 계산은 해당 판정에서 끝나며 문장으로 된 응답을 저장하거나 해석하는 단계가 없다. [§III-B](https://arxiv.org/pdf/2612.50648v1#page=3)

세 행동에 확률을 나눠 주는 방식은 학습에도 영향을 준다. [Glancer는 최근의 짧은 영상에 완료 여부와 눈에 보이는 이상 여부를 별개의 이진 질문으로 묻는다](/paper/p/2612.24607/). TaskJev는 동작이 아직 끝나지 않았다는 사실만 아는 경우에 두 후보의 확률을 합쳐 이 label에 대응시킬 수 있다. 지금 기다려야 할지 도움을 청해야 할지는 그 label만으로 정하지 않아도 된다.

### 기다려도 되는 순간과 실패를 어떻게 가르치는가?

한 번의 실행에서 학습 예시를 여러 개 만든다. 한 영상을 시작부터 5초까지 잘라 하나의 prefix를 만들고, 시작부터 8초까지 잘라 다른 prefix를 만든다. 각각은 그 시점까지 관측할 수 있는 정보로 지금 어떤 행동이 적절한지 묻는다. 같은 episode에서 나온 prefix는 모두 같은 split에 둔다. 저자들이 집계한 수는 학습 65,899개, 검증 3,442개, 시험 3,667개다. 이 숫자를 로봇의 독립 시행 수로 읽으면 데이터 규모를 과대평가한다. [§IV-A.2와 Table I](https://arxiv.org/pdf/2612.50648v1#page=4)

| 출처 | 학습 질문 수 | Label이 가르치는 내용 |
| --- | ---: | --- |
| AgiBot IL | 55,777 | 성공한 실행 도중은 Wait, 사람이 조작을 넘겨받기 직전은 Failure, 완료 시점은 Success다. 개입 시각이 불명확하면 완료 여부만 쓴다. |
| RoboReward | 6,688 | 다섯 등급 중 5만 완료다. 거의 끝난 4등급 영상도 아직 미완료라는 근거가 된다. |
| REASSEMBLE | 3,434 | 삽입, 제거, 배치 단계를 각각 언어로 기술한 subgoal에 연결하고 해당 단계의 결과를 사용한다. |

세 상태를 아는 예시에서는 지정된 후보의 확률을 높인다. 이진 label이 완료면 p(Success), 미완료면 p(Wait) + p(Failure)가 학습 대상이다. 예를 들어 성공 확률이 0.1로 같은 두 예측이 있다고 하자. 하나는 기다리는 쪽에, 다른 하나는 개입하는 쪽에 높은 점수를 줘도 미완료 확률은 모두 0.9다. 사람이 언제 조작을 넘겨받았는지 기록한 예시에서는 이 두 예측을 구별할 근거가 생긴다. 논문은 어떤 확률에 supervision을 주는지 설명하고 개별 loss를 최종 값으로 집계하는 방식은 명시하지 않는다. [§III-C](https://arxiv.org/pdf/2612.50648v1#page=3)

초깃값으로 OmniJev의 head와 low-rank adaptation(LoRA) 가중치를 가져온다. 처음 3 epoch에는 head만 학습하고 이후 2 epoch에는 adapter와 head를 함께 갱신한다. 유효 global batch size는 32다. 이 과정에서 원래 backbone 가중치와 vision encoder는 고정한다. 배포 때는 이렇게 학습한 모델이 점수를 내고 controller가 같은 신호가 이어졌는지 검사한다. [§IV-A.3](https://arxiv.org/pdf/2612.50648v1#page=4)

## 검증 결과

### 일곱 번 더 성공했는데 왜 개선율이 58.3%인가?

실물 Piper에서 두 조건 모두 Qwen-3.8-Max가 계획을 세우고 Piper에 맞춘 같은 π0.5 policy가 팔을 움직였다. 실행을 확인하는 방식을 바꿔 바구니 과제 세 가지를 조건별로 각각 30회 수행했다. 사람이 녹화 영상의 마지막 상태를 과제별로 미리 정한 기준에 따라 판정했다. 과일 과제에서는 먼저 모든 과일을 왼쪽 바구니에 모은 뒤 처음에 가운데 놓였던 과일만 오른쪽 바구니로 옮겨야 한다. 무슨 과일이 처음에 가운데 있었는지 알아야 마지막 배치를 해석할 수 있다. Monitor는 RGB 이력을 사용한다. 실물 실험 절에는 카메라 설치 위치와 gripper 사양이 적혀 있지 않다. [§IV-C](https://arxiv.org/pdf/2612.50648v1#page=6)

| AgileX Piper · 주기적 확인 → TaskJev | 전체 과제 성공 | 성공한 시행의 평균 시간(초) | 성공한 시행당 평균 VLM 호출 수 |
| --- | ---: | ---: | ---: |
| 한 칸씩 건너뛰며 옮기기 | 5/30 → 9/30 | 129.20 → 87.33 | 6.60 → 3.89 |
| 예시를 보고 분류하기 | 4/30 → 6/30 | 210.75 → 100.50 | 6.25 → 3.50 |
| 처음 가운데 있던 과일 옮기기 | 3/30 → 4/30 | 415.33 → 328.50 | 11.00 → 7.75 |
| 세 과제 종합 | 12/90 → 19/90 | 227.92 → 142.26 | 7.58 → 4.58 |

추가 성공 일곱 번 중 네 번이 한 칸씩 건너뛰는 과제에서 나왔다. 일곱 번을 기존 성공 횟수인 열두 번으로 나누면 초록의 상대 개선율 58.3%가 된다. 분모를 조건별 전체 시행 90회로 두면 성공률이 13.33%에서 21.11%로 7.78%p 올랐다는 뜻이다. 두 조건 모두 성공률 계산에는 모든 시행이 들어갔다. [Table III](https://arxiv.org/pdf/2612.50648v1#page=7)

시간을 비교할 때는 주기적으로 확인해 성공한 12회와 TaskJev로 성공한 19회만 집계했다. 시간이 가장 오래 걸린 과일 과제가 첫 평균에는 12회 중 3회, 둘째 평균에는 19회 중 4회 들어간다. 각 과제 안에서도 평균 시간이 모두 줄었기에 과제 구성의 차이만으로 감소 폭을 전부 설명할 수는 없다. 다만 같은 과제에서도 어느 시행이 성공에 포함됐는지는 달라질 수 있다. 각 조건에서 제외된 78회와 71회의 시간과 호출 수까지 알아야 로봇을 계속 운용할 때 드는 비용을 따질 수 있다. [§IV-C.2](https://arxiv.org/pdf/2612.50648v1#page=6)

### 성공률이 높아진 이유를 cache로 설명할 수 있을까?

Simulation에는 대조 조건이 하나 더 있다. TaskJev와 1 Hz 확인 주기, 3초 준비 시간을 유지하고 판정할 때마다 전체 이력을 다시 인코딩한다. 비교한 일곱 구성 모두 Qwen-3.8-Max가 계획과 복구를 맡고 π0.5가 15 Hz로 action chunk를 실행한다. 주기적으로 확인하는 baseline은 적어도 80 control step 간격으로 VLM에 묻는다. 나머지 비교군은 Robometer, SAFE, Valen-4B, autoregressive 방식으로 fine-tuning한 Qwen3.5-4B다. [§IV-B.1](https://arxiv.org/pdf/2612.50648v1#page=4) · [Table II](https://arxiv.org/pdf/2612.50648v1#page=5)

| Simulation · 구성별 시행 수 | 주기적 VLM 확인 | TaskJev streaming | TaskJev 전체 이력 재인코딩 |
| --- | ---: | ---: | ---: |
| Isaac Sim의 RoboVoLo · 12 × 20 · 전체 성공 | 24.17% | 28.75% | 29.58% |
| 동일한 240회 · 부분 점수 포함 | 42.34% | 50.02% | 50.00% |
| LIBERO-10 · 10 × 30 · 전체 성공 | 84.33% | 90.67% | 91.33% |
| RoboCerebra · 10 × 30 · 부분 점수 포함 | 75.7% | 77.6% | 78.0% |

LIBERO-10의 성공률을 횟수로 환산하면 300회 중 각각 253회, 272회, 274회다. 주기적 확인을 streaming TaskJev로 바꾸면 19회 더 성공해 횟수 기준으로 약 6.33%p 오른다. 전체 이력을 재인코딩한 쪽은 streaming보다 두 번 더 성공했다. RoboVoLo에서도 전체 성공은 240회 중 69회와 71회로 같은 두 번 차이가 난다. 그런데 부분 점수를 허용하면 streaming 쪽이 0.02%p 앞선다. RoboCerebra의 부분 점수만으로는 몇 번 완전히 성공했는지 알 수 없다. 압축의 효과가 가장 분명해지는 지표는 한 번 판정하는 데 걸리는 시간이다. [Table II와 Fig. 4](https://arxiv.org/pdf/2612.50648v1#page=5)

{% assign efficiency = page.figures[2] %}
{% include paper-figure.html figure=efficiency lang="ko" %}

같은 영상 표본을 RTX 5090 한 장에서 처리했다. 이력이 128초 가까이 쌓였을 때 한 번 판정하는 데 streaming은 약 0.18초, 전체 재인코딩은 1.99초가 걸렸다. 이 측정에서 1초의 확인 주기 안에 계산을 마친 쪽은 streaming이다. 이력이 256초일 때 GPU memory 최댓값은 각각 12.41 GiB와 15.89 GiB였다. 별도 실험에서는 LIBERO-10 영상에서 사람이 성공과 실패 시점을 표시했다. 개별 frame에 매긴 점수가 두 부류를 얼마나 잘 구분하는지 ROC 곡선 아래 면적으로 평가했다. TaskJev의 AUROC는 성공 0.873, 실패 0.868이었다. 성공에서 Robometer가 0.878, 실패에서 SAFE가 0.878을 기록했다. 여러 임계값을 통틀어 본 판별력만으로는 필요한 순간에 높은 점수가 두 번 연속 나오는 빈도를 알 수 없다. [Fig. 5](https://arxiv.org/pdf/2612.50648v1#page=5) · [§IV-B.3](https://arxiv.org/pdf/2612.50648v1#page=6)

LIBERO-10에 성공한 시행에서 TaskJev를 쓰자 simulator 안에서 흐른 시간은 평균 13.25초에서 12.65초로, 계산까지 포함한 실제 경과 시간은 38.32초에서 22.64초로 줄었다. 이 짧은 과제에서는 이력을 다시 인코딩한 쪽의 경과 시간이 평균 22.12초였다. Simulation에서는 기록된 모든 시행을 대상으로 simulator 시간 1분당 VLM을 몇 번 호출했는지 센다. 주기적 확인에서 streaming TaskJev로 바꾸자 RoboVoLo에서 7.22회에서 5.31회로, LIBERO-10에서 14.55회에서 7.84회로, RoboCerebra에서 7.80회에서 3.25회로 줄었다. 실물 Piper의 호출 수와는 시간 단위도 집계 대상도 다르다. [§IV-B.2–3](https://arxiv.org/pdf/2612.50648v1#page=6)

## 추가 분석

필자가 파지 동작에 적용해 보고 싶은 설계는 순간적인 실패 징후와 실제로 동작을 멈출 조건을 분리하는 것이다. [ReSET은 simulation에서 경보가 발생한 같은 상태로부터 두 가지 실행을 비교해](/paper/p/2612.24820/) 개입으로 실패를 막은 경우와 오히려 성공 기회를 잃은 경우를 구별하므로 바나나 사례에도 이 방식을 적용해 볼 만하다.

**한계(저자).** 저자들은 RoboCerebra에서 개선 폭이 작고 복잡한 과제에서는 긴 이력을 압축하면 성능이 일부 떨어진다고 지적한다. [§V](https://arxiv.org/pdf/2612.50648v1#page=6)

**확인 제안.** Failure 점수가 처음 높아진 순간에 simulator 상태를 저장하고 남은 동작 예산을 같게 맞춘 뒤, 즉시 개입하는 경우와 한 번 더 확인하는 경우를 비교해 실패를 막은 횟수와 성공 기회를 잃은 횟수를 함께 세어 보자.
