---
layout: paper-brief
nav_exclude: true
section: paper
title: "ThinkTime-Bench: How Fast Must a Robot Think?"
description: "In a ThinkTime-Bench simulation, Qwen3.8 chose the same seven skills twice. Counting inference time cut its progress from seven subgoals to three in 60 seconds."
paper_id: "arxiv:2612.48092"
permalink: /paper/p/2612.48092/
comment_id: "paper-2612.48092"
date: 2026-12-31
published_on: 2026-12-30
language: en
comments: true
authors: ["Junheng Liang", "Yuhang Yao", "Tianyu Shi", "Noah Feng", "Pengbin Feng", "Anna Min", "Yuxuan Li", "Xian Wang", "Yuyi Zhi", "Yujia Zhang", "Zeyu Wang", "Dangen She", "Junfan Zhu", "Xiaotong Zhang"]
affiliations: ["University of Science and Technology Beijing", "Carnegie Mellon University", "McGill University", "Inovance", "Amazon", "Massachusetts Institute of Technology", "Georgia Institute of Technology", "Zhejiang University", "University of Alberta", "University of California, Los Angeles", "Li Auto Inc."]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.48092v1
aliases: ["ThinkTime-Bench", "RoboCerebra", "Fast·Jev", "Fast·Text", "Dual·Plan", "Qwen3.8", "Time warp", "Decision efficiency"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.48092v1
  - label: Project and leaderboard
    url: https://vincent-leon.github.io/ThinkTime-Bench/
  - label: Code
    url: https://github.com/Vincent-Leon/ThinkTime-Bench
summary: "On 26 simulated tasks, Qwen3.8 completed a larger share of subgoals in one minute with a short answer per move than with extended reasoning, 61.8% versus 27.7%. Pausing the clock during inference reversed the order."
summary_ko: "시뮬레이션 과제 26개에서 Qwen3.8이 동작마다 짧게 답하면 1분 안에 세부 목표의 평균 61.8%를 달성했고, 길게 추론하면 27.7%를 달성했다. 추론 중에 시계를 멈추면 순위가 뒤집혔다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-manipulation, topic.agentic-robotics, topic.embodied-ai, contribution.benchmark, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, goal.control-responsiveness, goal.compute-efficiency, release.open-code, repro.seeds, repro.hyperparameters]
featured_tags: [contribution.benchmark, topic.agentic-robotics, action.discrete-skill, robust.latency-shift, transfer.distillation]
conditions:
  - label: "Visual track · Franka Panda in LIBERO household scenes · seven scripted skills on 8 tasks and a 26-task test"
    source: "§§3.1–3.3, Fig. 2, §S1, Fig. S4 and §S34, PDF pp. 3–4, 13, 16, 37"
    tags: [resourcerole.introduced, evalenv.simulation, sim.mujoco, bench.libero, armmodel.franka-panda, armcount.single-arm, embodiment.fixed-base-arm, scenario.tabletop, scenario.long-horizon, scenario.multi-stage, task.pick-and-place, task.pouring, object.articulated-object, agent.skill-library, agent.tool-use, role.executor, action.discrete-skill, modality.language, execution.closed-loop, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, dataunit.episode, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [origin.privileged, use.controller-feedback, stage.inference-only]
  - label: "RoboCerebra scorer · human demonstration replay before and after predicate repairs"
    source: "§3.1 and §S2, PDF pp. 3, 13"
    tags: [audittarget.evaluator-audit, issue.metric-validity, datasource.human-demonstrations, evalenv.offline-replay, protocol.offline-evaluation, protocol.automated-scoring, probe.re-evaluation, metric.success-rate]
  - label: "Qwen3.8, DeepSeek-V4.1 Flash and Gemma-4 31B · Fast·Text and Fast·Jev · 26 visual tasks, seed 3"
    source: "§§3.4–3.6, §5.1, Tables 1, S9 and S25, PDF pp. 4–7, 22, 33"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armmodel.franka-panda, family.vlm, modality.language, role.planner, agent.skill-library, trainstage.training-free, action.discrete-skill, protocol.closed-loop-rollout, robust.latency-shift, metric.latency, metric.task-score, metric.success-rate, statistics.paired-trials]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
  - label: "Slow · long reasoning before each skill · paused and two H20 token clocks on 26 visual tasks"
    source: "Fig. 3, Tables 1, S9, S13, S25 and S28, PDF pp. 7, 22–23, 33, 42"
    tags: [methodrole.baseline, evalenv.simulation, sim.mujoco, armmodel.franka-panda, family.vlm, modelname.qwen, role.planner, action.discrete-skill, modality.language, protocol.closed-loop-rollout, robust.latency-shift, statistics.paired-trials, statistics.confidence-interval, statistics.significance-test, auditoutcome.ranking-reversal, metric.latency, metric.task-score, metric.success-rate]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
  - label: "26 visual tasks · correcting physical failures with a minimum skill duration"
    source: "§S33 and Table S30, PDF pp. 37, 43"
    tags: [methodrole.ablation, probe.controlled-ablation, evalenv.simulation, sim.mujoco, armmodel.franka-panda, role.executor, action.discrete-skill, protocol.closed-loop-rollout, metric.task-score, robust.latency-shift, statistics.confidence-interval]
  - label: "Time warp · replay blocking calls from paused episodes to predict timed scores and break-even speeds"
    source: "§4, §§5.2–5.3, Fig. 4, Tables S12–S13, PDF pp. 5–8, 23"
    tags: [methodrole.proposed-method, evalenv.offline-replay, datasource.simulation-data, protocol.offline-evaluation, probe.counterfactual-test, robust.latency-shift, metric.task-score, metric.latency, statistics.confidence-interval]
  - label: "State track · Dual·Plan episode and plan counts at four compute speeds on 60 tasks"
    source: "§§3.3, 3.6, 5.2, §S5 and Table S3, PDF pp. 4–6, 17"
    tags: [evalenv.simulation, sim.mujoco, armmodel.franka-panda, agent.replanning, agent.subgoal-planning, object.partial-observability, robust.object-perturbation, role.planner, role.executor, action.discrete-skill, execution.asynchronous-inference, execution.closed-loop, protocol.closed-loop-rollout, robust.latency-shift, metric.latency, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
      - [origin.privileged, use.planner-input, stage.inference-only]
  - label: "Qwen3-VL-8B student · LoRA on 1,614 option labels from Qwen3.8 Slow"
    source: "§5.4, §§S30 and S36, PDF pp. 8, 33–34, 40"
    base_model: modelname.qwen3-vl
    tags: [methodrole.proposed-method, lineage.vlm, family.vlm, transfer.distillation, acceleration.policy-distillation, trainstage.fine-tuning, adapt.lora, learning.supervised-learning, objective.next-token-prediction, annotation.action-label, datasource.simulation-data, split.task-split, action.discrete-skill, traincoverage.multi-task-training, metric.sample-count]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, stage.training-only]
  - label: "One-token student and base model · 8 visual tasks, seeds 2–4, plus 14 variants with held-out goals"
    source: "§S30 and Table S26, PDF pp. 33–34"
    tags: [evalenv.simulation, sim.mujoco, armmodel.franka-panda, modelname.qwen3-vl, transfer.distillation, action.discrete-skill, protocol.closed-loop-rollout, exposure.held-out, statistics.multiple-seeds, evalcoverage.multi-task-evaluation, robust.latency-shift, metric.task-score]
    sensors:
      - [modality.rgb, cameraview.external-camera, origin.simulated, use.planner-input, stage.inference-only]
figures:
  - image: /paper/p/2612.48092/images/figure-s4.jpeg
    alt:
      en: "The first view in Memory Execution case 5. Four numbers point to objects on a cabinet and table in front of a Panda arm."
      ko: "Memory Execution 5번 과제의 첫 장면. Panda 앞 서랍장과 탁자 위 물체 네 개에 번호가 붙어 있다."
    caption:
      en: "Find the leftmost tag, the rightmost tag and the object closest to the rightmost one. The instruction keeps referring to these starting positions after the arm moves the objects."
      ko: "맨 왼쪽 물체, 맨 오른쪽 물체, 맨 오른쪽 물체와 가장 가까운 물체를 찾아보자. 팔이 물체를 옮긴 뒤에도 지시문 속 위치는 이 첫 장면을 기준으로 한다."
    locator: "Fig. S4 · PDF p. 16"
    source: https://arxiv.org/pdf/2612.48092v1#page=16
  - image: /paper/p/2612.48092/images/figure-2.png
    alt:
      en: "A model reads a snapshot, the clock delays its reply, the executor runs skills, and the scorer records when each subgoal is met."
      ko: "모델이 관측을 읽고 응답을 돌려줄 때까지의 지연, executor의 skill 실행과 세부 목표별 달성 시각을 보여 주는 도식."
    caption:
      en: "Compare the three decision times with the gray skill bar. The arrows above show where a new observation can enter while the current skill runs. Equation 1 discounts cached input."
      ko: "세 가지 응답 시간과 회색 막대의 동작 시간을 비교해 보자. 위쪽 화살표를 따라가면 동작 도중 새 관측을 받는 경로가 보인다. 식 1은 캐시에 있는 입력을 계산에서 뺀다."
    locator: "Fig. 2 · PDF p. 3"
    source: https://arxiv.org/pdf/2612.48092v1#page=3
  - image: /paper/p/2612.48092/images/figure-1.png
    alt:
      en: "Timeline of Qwen3.8 on one task with a vertical dashed line at 60 seconds and diamonds at completed subgoals."
      ko: "Qwen3.8의 한 과제 실행 기록. 세로 점선은 60초, 검은 마름모는 각 세부 목표를 달성한 시점이다."
    caption:
      en: "Count the diamonds to the left of the line in panel b. The second row still has four diamonds after the minute mark. The pale gaps show time spent deciding."
      ko: "가운데 그림에서 점선 왼쪽의 마름모를 세어 보자. 둘째 줄에는 60초를 지나서도 네 개가 더 있다. 옅은 색 구간은 다음 동작을 고르는 데 쓴 시간이다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.48092v1#page=1
  - image: /paper/p/2612.48092/images/figure-3.png
    alt:
      en: "Qwen3.8 scores against time on 26 tasks and a plot for eight tasks with paused score on the horizontal axis and decision efficiency on the vertical axis."
      ko: "과제 26개의 시간별 Qwen3.8 점수와, 과제 8개에서 추론 시간을 뺀 점수와 decision efficiency를 두 축에 놓은 그래프."
    caption:
      en: "In panel b move from 60 to 300 seconds and watch Slow approach Fast·Text. Panel c uses eight tasks. A larger rectangle means more progress by 60 seconds."
      ko: "왼쪽 아래에서 60초부터 300초까지 따라가면 Slow가 Fast·Text에 가까워진다. 오른쪽은 8개 과제의 결과로, 직사각형 넓이가 60초 안에 달성한 세부 목표의 평균 비율이다."
    locator: "Fig. 3 · PDF p. 7"
    source: https://arxiv.org/pdf/2612.48092v1#page=7
---

## At a Glance

- **Problem.** A planner can choose every move correctly and still miss a deadline. A simulator that pauses for each answer gives the arm the entire minute to move.
- **Contribution.** ThinkTime-Bench measures how much a simulated Franka Panda accomplishes while decisions and movements share a time budget.
- **Novelty.** A clock assigns a delay to each model call from the tokens it processes. Replaying the delays on a recorded run estimates how much faster the model would have to respond to justify longer reasoning.
- **Evidence.** Across 26 visual tasks, Qwen3.8 scored 0.706 with extended reasoning and 0.618 with short answers when inference was free. At the reference speed those scores were 0.277 and 0.618 after one minute.
- **Limitation.** The main instructions give the steps in order. A scripted executor knows object poses. The test concentrates on identifying objects and keeping track of progress.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### Which object goes into the plate first?

Start with the four numbers in the picture. Pour from the leftmost object into the rightmost one and put the first object down on the coffee table. Now pour from the object closest to the rightmost one into that same destination. Put the second source down and open the top drawer. Would it help to measure the distances again after the first pour?

That could change the answer. Every spatial reference points back to the initial view, which stays in the prompt. In this episode the chocolate pudding on the cabinet is 3, the plate is 1 and the wine bottle nearest the plate is 2. The ketchup marked 4 can stay where it is. Even if the pudding ends up right beside the plate, the second pour still calls for the bottle. The numbers change with the seed. The planner gets the tagged 512 × 512 image without object names or coordinates. [§S1](https://arxiv.org/pdf/2612.48092v1#page=13) · [Fig. S4](https://arxiv.org/pdf/2612.48092v1#page=16) · [§S34](https://arxiv.org/pdf/2612.48092v1#page=37)

There are five instructions and seven subgoals. To see where the extra two come from, try to execute the sequence with one empty gripper. Pick up 3, pour it over 1 and place 3 on the table. Pick up 2, pour it over 1 and place 2 on the table. Now the gripper is free to open the drawer. Each pour needs a pick first. In the benchmark a pour can earn credit when the held object tilts over the target within a prescribed radius. The scorer also accepts placing the object inside, to accommodate demonstrations with rigid food packages. Measuring how much liquid arrived would require a different test. [Scoring rules](https://arxiv.org/pdf/2612.48092v1#page=13) · [Legal actions](https://arxiv.org/pdf/2612.48092v1#page=39)

### Where does the model spend a minute?

Memory Execution case 5 belongs to a set of RoboCerebra tasks in LIBERO household scenes. MuJoCo runs a simulated Franka Panda at 20 Hz. The model calls one of seven scripted skills, pick, place, pour, open or close a drawer, turn on the stove, or wait. The executor uses the true poses to carry out the call. It can still drop the object or report that the target is out of reach. The next decision can use the history and a time-stamped view showing the held object, gripper state and running skill alongside the third-person image. A planner can ask for that view while a skill is running. [§§3.1–3.3](https://arxiv.org/pdf/2612.48092v1#page=3) · [§S36](https://arxiv.org/pdf/2612.48092v1#page=39)

**Fast·Jev** assigns letters to legal actions and picks one in a single forward pass. Its menu includes distractions such as picking up the ketchup. **Fast·Text** writes a brief reason and one JSON action. **Slow** reasons before each action with a limit of 4,096 output tokens. A truncated reply costs time, executes nothing and requires another decision. Five consecutive invalid replies end the episode. [§3.6](https://arxiv.org/pdf/2612.48092v1#page=4) · [Output rules](https://arxiv.org/pdf/2612.48092v1#page=39)

{% assign loop_figure = page.figures[1] %}
{% include paper-figure.html figure=loop_figure lang="en" %}

On the **paused clock**, a model call takes zero simulated seconds. On the **wall clock**, the delay is the actual response time. On the **token clock**, the simulator freezes during computation, then advances by an estimated delay before releasing the answer. Any skill already in progress gets to run during that interval. The same call therefore consumes the same amount of simulated time on different hosts given the same token counts, cache hits and compute profile. [Eq. 1](https://arxiv.org/pdf/2612.48092v1#page=4)

For Qwen3.8 the authors fit an NVIDIA H20 profile to 21,436 calls. Start with 0.056 seconds per request. Add one second per 3,136 uncached input tokens and one second per 75.6 output tokens. Multiply the sum by **k**. The reference setting is k = 1. At k = 4 the same answer takes four times as long. Even a one-letter answer incurs the cost of reading the scene. On the eight visual tasks at k = 1, median decision times were 0.4 seconds for Fast·Jev, 1.3 for Fast·Text and 14.1 for Slow. A skill took a median 3.65 seconds across the reported eight-task runs, including waits and failures. [Table S1](https://arxiv.org/pdf/2612.48092v1#page=16) · [Table 2](https://arxiv.org/pdf/2612.48092v1#page=8) · [Skill durations](https://arxiv.org/pdf/2612.48092v1#page=39)

### Seven decisions, two finish times

With seed 2 and inference paused, Qwen3.8 Slow finished the drawer task in 33.5 seconds. At the reference speed Slow chose the same seven skills in the same order, reached three subgoals by 60 seconds and finished the seventh at 120.8 seconds. Fast·Text finished all seven by 41.6 seconds at that speed. Fast·Jev mistook the bottle for the leftmost object, poured from it twice and stopped with four of seven. Its quick responses gave it time to act twice on the same mistake. [§S1](https://arxiv.org/pdf/2612.48092v1#page=13)

{% assign timeline = page.figures[2] %}
{% include paper-figure.html figure=timeline lang="en" %}

The score **S(B)** is the fraction of initially outstanding subgoals met by second B. Progress accumulates in order for each object. The timed Slow episode scores 3/7 at 60 seconds and 7/7 at 300. An episode can finish when all subgoals pass, when the model declares completion and a second call confirms it, or upon reaching 40 skill calls or 300 seconds. That check reads a snapshot without access to the scorer. An early stop can therefore leave the episode with partial credit. [§3.2](https://arxiv.org/pdf/2612.48092v1#page=3) · [§3.5](https://arxiv.org/pdf/2612.48092v1#page=4) · [Completion check](https://arxiv.org/pdf/2612.48092v1#page=39)

## What the Benchmark Reveals

### Does a better grasp rescue the slower planner?

The authors first tried extending eight visual tasks to 59. In 33 they had to name some objects. The pilot missed its planned threshold for how much the image should help DeepSeek-V4.1. They then selected the 26 that use only spatial references, recorded a new hypothesis and ran seed 3. Several configurations share a goal, so the uncertainty estimates resample 11 goal clusters. The original tasks recur in this set. This tests another seed and another model on familiar goals. [§S29](https://arxiv.org/pdf/2612.48092v1#page=32) · [Table S25](https://arxiv.org/pdf/2612.48092v1#page=33)

Each cell below averages the subgoal fraction over 26 simulated Panda episodes. The agents share the third-person view and executor. Each model has its own H20 profile. Within a cell, read **Fast·Text → Slow**. [Table 1](https://arxiv.org/pdf/2612.48092v1#page=7) · [Table S25](https://arxiv.org/pdf/2612.48092v1#page=33)

| Model | 60 s, paused | 60 s, k = 1 | 60 s, k = 4 | 300 s, k = 1 |
| --- | ---: | ---: | ---: | ---: |
| Qwen3.8 | 0.618 → 0.706 | 0.618 → 0.277 | 0.479 → 0.049 | 0.667 → 0.681 |
| DeepSeek-V4.1 Flash | 0.685 → 0.718 | 0.636 → 0.458 | 0.507 → 0.209 | 0.722 → 0.689 |
| Gemma-4 31B | 0.722 → 0.801 | 0.662 → 0.360 | 0.443 → 0.115 | 0.760 → 0.745 |

Divide Qwen3.8 Slow’s 0.277 by its paused 0.706. This **decision efficiency** of 0.39 means it retained about 39% of its progress at the one-minute mark. Counting only fully finished tasks gives zero of 26 for Slow and eight of 26 for Fast·Text at k = 1. With five minutes their mean progress differs by just 0.014 in Slow’s favor, with a 95% interval from −0.166 to +0.172. [§S12](https://arxiv.org/pdf/2612.48092v1#page=21) · [Table S9 and §S14](https://arxiv.org/pdf/2612.48092v1#page=22)

A physical failure could waste more time for the agent that needs a long call to retry. The authors let the original skill run, then forced a successful outcome after a physical failure, for example by attaching a dropped object to the gripper. The skill still took at least its median duration. Invalid requests such as placing into a closed drawer still failed. At k = 1, correcting physical failures raised the 60-second score from 0.277 to 0.340 for Qwen3.8 Slow and from 0.618 to 0.728 for Fast·Text. The gap grew from 0.341 to 0.388. Faster decisions still left time for more work even after the executor got better. [§S33](https://arxiv.org/pdf/2612.48092v1#page=37) · [Table S30](https://arxiv.org/pdf/2612.48092v1#page=43)

{% assign scores = page.figures[3] %}
{% include paper-figure.html figure=scores lang="en" %}

### How fast would Slow have to be?

The authors call their replay a **time warp**. For each completed subgoal in a paused run, add the estimated duration of every preceding call that blocked the arm. Count how many shifted timestamps still fit. In the seven-skill example the calls add up to 117 seconds at reference speed. Replay puts the last subgoal near 151 seconds and predicts two by the first minute. The timed run actually reached three. Both runs can choose the same skills while producing different lengths of reasoning. [§4, Eq. 2](https://arxiv.org/pdf/2612.48092v1#page=5)

Replay both strategies across a grid of k values and find the slowest compute at which Slow still matches or beats Fast·Text. For Qwen3.8 on the 26 tasks at 60 seconds the estimate is k = 0.19, roughly 5.3 times the reference speed. In 21% of 8,000 goal-cluster resamples Slow still trailed at the fastest setting, 16 times reference speed. The small paused lead over Fast·Text is statistically uncertain, so even unlimited acceleration offers no assured win. [Tables S12–S13](https://arxiv.org/pdf/2612.48092v1#page=23)

The replay assumes that waiting leaves the next choice intact. Consider [the carton moving down a rail in RUABench](/paper/p/2612.25287/). A delay can put the target beyond reach. Even a stationary scene can break the assumption if a fast branch acts while a slower branch prepares a plan. In the separate 60-task state track, which supplies object positions and drawer openings, Qwen3.8 Dual·Plan ran these two branches in parallel. It adopted a plan in 52 episodes at k = 1 and 18 at k = 16. The share of delivered plans that no longer fit barely moved, from 36% to 37%. The share of all planning calls still running at episode end rose from 9% to 46%. At k = 16 replay predicted 0.653 by 60 seconds and the run scored 0.552. [§S5, Table S3](https://arxiv.org/pdf/2612.48092v1#page=17)

### Can the model learn which letter to pick?

The authors rebuilt the legal menu at recorded teacher decisions on other goals. They kept 1,614 training decisions from Qwen3.8 Slow. A Qwen3-VL-8B student learned the chosen letter with cross-entropy on its first output token. Training used rank-16 LoRA on the language layers for two epochs with the vision encoder frozen. The student never saw the reasoning. At deployment it chose one option per call. [§S30](https://arxiv.org/pdf/2612.48092v1#page=33) · [Training settings](https://arxiv.org/pdf/2612.48092v1#page=40)

On the original eight visual tasks, with their goals held out and seeds 2–4 averaged within task, the base 8B model scored 0.427 at 60 seconds and k = 1. The student scored 0.773 and its teacher 0.444. With inference paused the teacher still led, 0.864 to 0.787. This is a way to use good decisions offline while retaining a fast interface. [Think Slow, Act Fast trains a student on the arm motion needed to catch a ball](/paper/p/2612.32909/). Here the student learns which skill to request and the scripted executor still handles the movement. [Table S26](https://arxiv.org/pdf/2612.48092v1#page=34)

## Further Analysis

I would log each subgoal timestamp alongside the model calls that actually held up the arm. Replaying those calls gives a prediction to check against the next timed run, even when both runs end in success.

**Limitation (authors).** Scaling k stretches input processing and generation together, while actual GPUs can speed up one and slow down the other. [§S3](https://arxiv.org/pdf/2612.48092v1#page=16)

**Proposed check.** On the same 60 state tasks, delay only the background plans and measure how many arrive too late to act on, how many fail the state check and how much progress each delay costs. [§S5](https://arxiv.org/pdf/2612.48092v1#page=17)

### Related Papers

- [How a physical SO101 arm hides the next policy call during a pick-and-place motion](/paper/p/2612.12567/)
- [How One More Look separates a passive wait from a first move that rules out every correction](/paper/p/2612.18240/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 로봇이 매번 정확한 동작을 골라도 마감을 놓칠 수 있다. 모델이 답할 때마다 시뮬레이터를 멈추면 로봇은 1분을 온전히 움직이는 데 쓸 수 있다.
- **기여.** ThinkTime-Bench는 시뮬레이션 속 Franka Panda가 판단과 동작에 주어진 시간을 나눠 쓰며 어디까지 일을 마치는지 잰다.
- **Novelty.** 모델이 처리한 토큰 수로 호출마다 걸리는 시간을 계산한다. 기록된 실행에 이 시간을 더해 가며 긴 추론이 유리해지려면 얼마나 빨리 답해야 하는지 추정한다.
- **검증.** 시각 과제 26개에서 Qwen3.8이 길게 추론할 때와 짧게 답할 때의 1분 점수는 추론 시간을 빼면 0.706과 0.618이었다. 기준 속도로 추론 시간을 포함하면 0.277과 0.618이었다.
- **한계.** 기본 지시문에 동작 순서가 나오고 미리 작성한 실행 프로그램이 물체의 실제 위치와 자세를 안다. 이 조건에서는 물체를 구별하고 어디까지 진행했는지 파악하는 능력이 중요하다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 접시에 먼저 부어야 하는 물체는 몇 번일까?

그림 속 번호 네 개를 보고 다음 지시를 따라가 보자. 맨 왼쪽 물체의 내용물을 맨 오른쪽 물체에 붓고 첫 물체를 탁자에 내려놓는다. 이번에는 맨 오른쪽 물체와 가장 가까운 물체를 골라 같은 곳에 붓는다. 두 번째 물체도 탁자에 내려놓은 뒤 맨 위 서랍을 연다. 첫 번째 물체를 내려놓고 나서 거리를 다시 재면 두 번째 물체를 더 잘 고를 수 있을까?

다시 재면 답이 바뀔 수 있다. 지시문 속 위치는 모두 첫 장면이 기준이다. 그래서 이후에도 처음 번호를 붙인 화면을 프롬프트에 남겨 둔다. 이 장면에서 맨 왼쪽 서랍장 위 초콜릿 푸딩은 3번, 맨 오른쪽 접시는 1번, 접시와 가장 가까운 와인병은 2번이다. 케첩 4번은 그대로 두면 된다. 첫 동작을 마치고 푸딩을 접시 바로 옆에 내려놓더라도 두 번째로 들어야 할 물체는 여전히 와인병이다. 번호는 seed에 따라 바뀐다. Planner는 512 × 512 화면에서 번호를 볼 수 있지만 물체의 이름과 좌표는 받지 못한다. [§S1](https://arxiv.org/pdf/2612.48092v1#page=13) · [Fig. S4](https://arxiv.org/pdf/2612.48092v1#page=16) · [§S34](https://arxiv.org/pdf/2612.48092v1#page=37)

지시는 다섯 단계인데 채점할 세부 목표는 일곱 개다. 빈 gripper 하나로 순서대로 해 보면 두 단계가 어디서 더 생기는지 보인다. 3번을 집고, 1번 위에서 기울이고, 3번을 탁자에 놓는다. 다시 2번을 집고, 1번 위에서 기울이고, 2번을 탁자에 놓는다. 이제 손이 비었으니 서랍을 열 수 있다. 물체를 부으려면 그때마다 먼저 집어야 한다.

여기서 붓기에 성공했다는 말은 어떤 뜻일까? Gripper로 잡은 물체를 목표 용기 위에서 정해진 반경 안에 두고 기울이면 점수를 받을 수 있다. 단단한 식품 포장을 통째로 용기에 넣은 사람의 시연도 있어서 이 동작 역시 인정한다. 실제로 접시에 액체가 얼마나 담겼는지 알려면 별도 측정이 필요하다. [채점 규칙](https://arxiv.org/pdf/2612.48092v1#page=13) · [선택 가능한 동작](https://arxiv.org/pdf/2612.48092v1#page=39)

### 모델은 1분을 어디에 쓸까?

앞 장면은 RoboCerebra의 Memory Execution 5번 과제다. LIBERO의 가정 환경에 Franka Panda 한 대를 두고 MuJoCo에서 20 Hz로 실행한다. 모델은 미리 작성해 둔 일곱 가지 동작을 호출할 수 있다. 집기, 놓기, 붓기, 서랍 열기와 닫기, 가스레인지 켜기, 기다리기다. 동작을 수행하는 프로그램인 executor는 물체의 실제 위치와 자세를 이용한다. 그래도 물체를 놓치거나 손이 닿지 않는다고 보고할 수 있다.

다음에 무엇을 할지 정할 때 모델은 지금까지의 기록과 관측 시각이 붙은 최신 화면을 받는다. 외부 카메라로 본 장면에 더해 손에 든 물체와 gripper 상태, 실행 중인 동작도 알 수 있다. 지금 동작이 끝나기 전에도 새 관측으로 다음 결정을 준비할 수 있다. [§§3.1–3.3](https://arxiv.org/pdf/2612.48092v1#page=3) · [§S36](https://arxiv.org/pdf/2612.48092v1#page=39)

**Fast·Jev**는 현재 가능한 행동마다 알파벳을 하나씩 붙여 놓고, 모델을 한 번 통과시켜 한 글자를 고른다. 케첩을 집는 것처럼 실행은 가능해도 이번 일에는 필요 없는 선택지도 있다. **Fast·Text**는 짧게 이유를 설명하고 JSON으로 행동 하나를 답한다. **Slow**는 매번 행동을 정하기 전에 길게 추론한다. 출력 한도인 4,096토큰에 걸려 답이 잘리면 시간은 이미 썼지만 동작은 하나도 실행하지 못한 채 결정을 다시 내려야 한다. 유효하지 않은 응답이 다섯 번 연속 나오면 그 시행을 끝낸다. [§3.6](https://arxiv.org/pdf/2612.48092v1#page=4) · [출력 규칙](https://arxiv.org/pdf/2612.48092v1#page=39)

{% assign loop_figure = page.figures[1] %}
{% include paper-figure.html figure=loop_figure lang="ko" %}

**Paused clock**은 모델을 한 번 호출하는 데 시뮬레이션 시간으로 0초가 걸린다고 본다. **Wall clock**은 실제 응답 시간을 잰다. **Token clock**에서는 우선 모델이 계산하는 동안 시뮬레이션을 멈춘다. 답을 얻고 나면 토큰 수로 추정한 시간만큼 시뮬레이션을 진행한 뒤에야 그 답을 전달한다. 이미 진행 중인 동작이 있다면 그동안 팔이 움직인다. 따라서 토큰 수와 캐시 적중량, 계산에 쓰는 장비 특성이 같으면 실험을 어느 컴퓨터에서 돌려도 같은 호출에 같은 시간을 부과할 수 있다. [식 1](https://arxiv.org/pdf/2612.48092v1#page=4)

저자들은 NVIDIA H20에서 Qwen3.8을 21,436회 호출한 기록으로 시간을 추정했다. 호출 한 번에 기본 0.056초를 잡고, 캐시에서 재사용하지 못한 입력 3,136토큰당 1초와 출력 75.6토큰당 1초를 더한다. 여기에 **k**를 곱한다. k = 1이 기준 속도이고 k = 4면 같은 답을 받는 데 네 배가 걸린다. 한 글자만 답해도 장면을 읽는 시간은 든다.

시각 과제 8개에서 k = 1일 때 한 번 결정하는 데 걸린 시간의 중앙값은 Fast·Jev가 0.4초, Fast·Text가 1.3초, Slow가 14.1초였다. 이 과제들에서 기다리기와 실패까지 포함해 동작 한 번을 실행하는 데 걸린 시간의 중앙값은 3.65초였다. [Table S1](https://arxiv.org/pdf/2612.48092v1#page=16) · [Table 2](https://arxiv.org/pdf/2612.48092v1#page=8) · [동작별 소요 시간](https://arxiv.org/pdf/2612.48092v1#page=39)

### 똑같이 일곱 동작을 골랐는데 언제 끝났을까?

Seed 2에서 추론 중 시계를 멈추면 Qwen3.8 Slow는 33.5초 만에 서랍까지 열었다. 기준 속도에서 Slow는 같은 일곱 동작을 같은 순서로 골랐지만 60초까지 세 가지 목표만 달성했고 마지막 목표는 120.8초에 달성했다. 같은 속도에서 Fast·Text는 41.6초 만에 일곱 개를 모두 마쳤다. Fast·Jev는 맨 왼쪽 물체가 와인병이라고 잘못 판단해 와인병으로 두 번 붓고 네 개만 달성한 채 끝났다. 가장 빨리 답한 모델은 시간이 충분해도 첫 물체를 잘못 고른 실수를 만회하지 못했다. [§S1](https://arxiv.org/pdf/2612.48092v1#page=13)

{% assign timeline = page.figures[2] %}
{% include paper-figure.html figure=timeline lang="ko" %}

**S(B)**는 시작할 때 남아 있던 세부 목표 중 B초 안에 달성한 비율이다. 채점기는 물체별로 정해진 순서에 따라 목표 달성을 인정하고 한번 받은 점수는 유지한다. 방금 본 Slow의 기준 속도 시행은 60초에 3/7점, 300초에 7/7점이다. 60초는 중간에 점수를 읽는 시점이므로 그때까지 못한 일은 이후에도 계속할 수 있다.

모든 세부 목표를 달성하거나 모델이 끝났다고 선언한 뒤 별도의 완료 검사도 동의하면 시행을 끝낸다. 동작을 40번 호출하거나 300초가 지나도 종료한다. 완료 검사에는 현재 관측을 읽는 모델을 쓴다. 이 모델은 채점기 결과를 볼 수 없어서 세부 목표가 남았는데도 끝났다고 판단할 수 있다. 이때도 채점기는 실제로 달성한 만큼만 점수를 준다. [§3.2](https://arxiv.org/pdf/2612.48092v1#page=3) · [§3.5](https://arxiv.org/pdf/2612.48092v1#page=4) · [완료 검사](https://arxiv.org/pdf/2612.48092v1#page=39)

## 벤치마크에서 드러난 차이

### 물체를 놓치는 실수를 없애면 느린 판단이 유리해질까?

저자들은 처음에 시각 과제 8개를 59개로 늘려 보았다. 그중 33개에서는 위치만으로 물체를 가리키기 어려워 일부 물체의 이름을 알려 줘야 했다. 예비 실험에서 DeepSeek-V4.1이 이미지 덕분에 얻은 점수 차이가 미리 정해 둔 기준에 미치지 못했다. 저자들은 그 뒤 위치만으로 물체를 지정할 수 있는 26개를 골라 새 가설을 기록하고 seed 3으로 다시 시험했다.

여러 과제가 같은 목표를 공유한다. 저자들은 불확실성을 계산할 때 목표가 같은 과제를 묶어 11개 그룹 단위로 다시 표본을 뽑았다. 처음 8개 과제도 여기에 들어간다. 따라서 이 실험은 앞서 본 목표들에 대해 seed를 바꾸고 모델을 추가해도 결과가 이어지는지 확인한 것이다. [§S29](https://arxiv.org/pdf/2612.48092v1#page=32) · [Table S25](https://arxiv.org/pdf/2612.48092v1#page=33)

표의 각 칸은 같은 외부 카메라와 executor를 쓰는 Panda 시뮬레이션 26회에서 세부 목표 달성 비율을 평균한 값이다. 모델별로 H20에서 측정한 특성을 적용했다. 각 칸은 **Fast·Text → Slow** 순서로 읽으면 된다. [Table 1](https://arxiv.org/pdf/2612.48092v1#page=7) · [Table S25](https://arxiv.org/pdf/2612.48092v1#page=33)

| 모델 | 60초, 추론 시간 제외 | 60초, k = 1 | 60초, k = 4 | 300초, k = 1 |
| --- | ---: | ---: | ---: | ---: |
| Qwen3.8 | 0.618 → 0.706 | 0.618 → 0.277 | 0.479 → 0.049 | 0.667 → 0.681 |
| DeepSeek-V4.1 Flash | 0.685 → 0.718 | 0.636 → 0.458 | 0.507 → 0.209 | 0.722 → 0.689 |
| Gemma-4 31B | 0.722 → 0.801 | 0.662 → 0.360 | 0.443 → 0.115 | 0.760 → 0.745 |

Qwen3.8 Slow의 기준 속도 점수 0.277을 시계를 멈췄을 때의 0.706으로 나누면 약 0.39다. 저자들이 **decision efficiency**라고 부르는 이 값은 추론 시간을 포함해도 1분 시점의 점수를 얼마나 유지했는지 나타낸다. 이 경우 약 39%다. 반면 세부 목표를 빠짐없이 달성한 과제만 세면 k = 1에서 60초 안에 Slow는 26개 중 하나도 끝내지 못했고 Fast·Text는 8개를 마쳤다. 5분까지 기다리면 평균 점수는 Slow가 0.014 앞서고 그 차이의 95% 신뢰구간은 −0.166에서 +0.172까지다. [§S12](https://arxiv.org/pdf/2612.48092v1#page=21) · [Table S9와 §S14](https://arxiv.org/pdf/2612.48092v1#page=22)

물체를 놓치면 다시 집을지 결정해야 한다. 이때마다 길게 추론하는 쪽이 특히 손해를 볼 수 있다. 저자들은 원래 동작을 먼저 실행한 뒤 물리적으로 실패한 경우에만 성공한 상태로 바꿨다. 예를 들어 물체를 놓치면 gripper에 붙여 준다. 이때도 해당 동작에 걸리는 시간의 중앙값 이상을 썼다. 닫힌 서랍에 물체를 넣으라는 식으로 애초에 실행 조건을 만족하지 못한 명령은 그대로 실패했다.

k = 1에서 물리적 실패를 보정하자 60초 점수가 Qwen3.8 Slow는 0.277에서 0.340으로, Fast·Text는 0.618에서 0.728로 올랐다. 두 점수의 격차는 0.341에서 0.388로 커졌다. 재시도가 줄어들면 짧게 답하는 쪽도 같은 1분 동안 더 많은 일을 할 수 있다. [§S33](https://arxiv.org/pdf/2612.48092v1#page=37) · [Table S30](https://arxiv.org/pdf/2612.48092v1#page=43)

{% assign scores = page.figures[3] %}
{% include paper-figure.html figure=scores lang="ko" %}

### Slow가 따라잡으려면 얼마나 빨라야 할까?

저자들은 추론 중 시계를 멈춘 기록에서 각 세부 목표의 달성 시각을 다시 계산한다. 그 목표를 달성하기 전에 팔이 멈춰서 응답을 기다려야 했던 모든 호출의 예상 시간을 더한다. 이렇게 뒤로 밀린 시각 중 몇 개가 여전히 제한 시간 안에 드는지 세는 방법을 **time warp**라고 부른다.

앞서 본 일곱 동작의 예에서 처음 기록한 호출에 기준 속도를 적용하면 대기 시간의 합이 117초다. 이대로라면 마지막 목표는 약 151초에 달성하고 1분 안에 마치는 목표는 두 개로 예측된다. 실제로 기준 속도에서 다시 실행하면 세 개를 마쳤다. 두 번의 실행에서 같은 동작을 고르더라도 매번 그 결정을 내리기까지 생성하는 토큰 수는 달라질 수 있다. [§4, 식 2](https://arxiv.org/pdf/2612.48092v1#page=5)

이제 두 전략의 기록에 여러 k를 대입해 Slow가 Fast·Text와 비기거나 이기는 가장 느린 계산 속도를 찾는다. Qwen3.8의 26개 과제를 60초에 채점할 때 추정치는 k = 0.19다. 기준보다 약 5.3배 빨라야 한다는 뜻이다. 그런데 목표 그룹을 단위로 표본을 8,000번 다시 뽑자 그중 21%에서는 시험한 최고 속도인 16배에서도 Slow가 뒤졌다. 추론 시간을 전혀 세지 않았을 때조차 Fast·Text를 앞선 폭이 통계적으로 뚜렷하지 않다. 따라서 5.3배를 넘으면 순위가 반드시 바뀐다고 보기는 어렵다. [Tables S12–S13](https://arxiv.org/pdf/2612.48092v1#page=23)

이 계산은 한참 기다려도 다음에 할 일이 그대로라는 가정에 의존한다. [RUABench에서 레일 위를 달리는 달걀판](/paper/p/2612.25287/)이라면 응답을 기다리는 사이에 목적지가 손이 닿는 범위를 벗어날 수 있다. 주변 물체가 가만히 있어도 느린 모델이 계획을 세우는 동안 빠른 모델이 팔을 움직이면 마찬가지 문제가 생긴다.

별도 실험인 state track에서는 과제 60개에 대해 물체 위치와 서랍이 열린 정도까지 알려 줬다. Qwen3.8 Dual·Plan은 모델을 병렬로 호출해 한쪽이 동작을 고르는 사이 다른 한쪽이 전체 계획을 세운다. 한 번이라도 계획을 채택한 시행은 k = 1에서 52회, k = 16에서 18회였다. 도착한 계획 중 현재 상태와 맞지 않는 비율은 36%에서 37%로 거의 같았다. 반면 시행이 끝날 때까지 계산 중이던 호출은 전체 계획 요청의 9%에서 46%로 늘었다. k = 16일 때 기록으로 예측한 60초 점수는 0.653이었지만 실제 점수는 0.552였다. [§S5, Table S3](https://arxiv.org/pdf/2612.48092v1#page=17)

### 한 글자만 답해도 물체를 제대로 고를 수 있을까?

저자들은 다른 목표로 Qwen3.8 Slow를 실행한 기록을 따라가며 각 판단 시점에 가능한 행동 목록을 복원했다. 학습에 쓴 결정은 1,614개다. 학생 모델 Qwen3-VL-8B는 첫 출력 토큰 자리에서 교사가 고른 행동의 알파벳에 높은 확률을 주도록 cross-entropy loss를 줄였다. Vision encoder는 고정하고 언어 모델 층에 rank 16인 LoRA를 적용해 두 epoch 동안 학습했다. 학생은 교사의 추론 과정을 보지 못했다. 실행할 때는 매번 선택지 한 글자만 고른다. [§S30](https://arxiv.org/pdf/2612.48092v1#page=33) · [학습 설정](https://arxiv.org/pdf/2612.48092v1#page=40)

처음 8개 시각 과제의 목표는 학습에서 빼 두었다. 이 과제들에서 seed 2–4의 점수를 과제별로 평균하고, 60초에 k = 1로 비교하면 학습 전 8B 모델은 0.427, 학생은 0.773, 교사는 0.444였다. 추론 시간을 제외하면 여전히 교사가 0.864로 학생의 0.787을 앞섰다. 긴 추론 끝에 내린 결정을 미리 학습해 두면 실행 때는 짧게 답하면서도 상당 부분을 따라갈 수 있다는 결과다. [Think Slow, Act Fast에서는 공을 잡을 때 팔이 움직인 궤적을 학생에게 가르친다](/paper/p/2612.32909/). 여기서는 어떤 동작을 요청할지 학습하고 실제 움직임은 계속 executor가 맡는다. [Table S26](https://arxiv.org/pdf/2612.48092v1#page=34)

## 추가 분석

필자는 세부 목표별 달성 시각과 그때까지 팔이 실제로 멈춰 기다린 호출을 함께 기록해 두겠다. 두 시행이 모두 성공으로 끝나더라도 이 기록으로 예상한 시각과 다음 실행에서 측정한 시각을 비교할 수 있다.

**한계(저자).** k를 바꾸면 입력을 읽는 시간과 답을 생성하는 시간이 같은 비율로 달라지지만, 실제 GPU를 바꾸면 한쪽은 빨라지고 다른 쪽은 느려질 수 있다. [§S3](https://arxiv.org/pdf/2612.48092v1#page=16)

**확인 제안.** 같은 state track 과제 60개에서 백그라운드로 계산하는 계획의 전달 시점만 늦춰 보자. 쓸 기회를 놓친 계획과 현재 상태에 맞지 않아 기각된 계획을 따로 세고 지연별 세부 목표 점수와 대조하면 두 원인을 구분하는 데 도움이 된다. [§S5](https://arxiv.org/pdf/2612.48092v1#page=17)

### 관련 논문

- [실물 SO101이 물체를 옮기는 동안 다음 policy 호출을 처리하는 방법](/paper/p/2612.12567/)
- [One More Look에서 가만히 기다린 경우와 첫 동작으로 모든 보정 기회를 잃은 경우를 구분한 실험](/paper/p/2612.18240/)
