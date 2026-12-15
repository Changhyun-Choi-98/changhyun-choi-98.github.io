---
layout: paper-brief
nav_exclude: true
section: paper
title: "Tabletop Benchmarks Hide the Gap: Evaluating Frontier LLMs on Real Humanoids and Dexterous Hands"
description: "Does a tabletop score tell you which LLM can run a robot hand or a humanoid? In CurrentDojo, three models sat 14 points apart on fixed arms and 59 on a Unitree G1."
paper_id: arxiv:2612.19531
permalink: /paper/p/2612.19531/
comment_id: paper-2612.19531
date: 2026-12-15
published_on: 2026-12-12
language: en
comments: true
authors: ["Current Robotics Research Team", "Yaxuan Li", "Yefei Chen", "Zhongyi Zhou", "Yu Chen", "Chenguang Cui", "Jinming Li", "Junjie Wen", "Yichen Zhu"]
affiliations: ["Current Robotics"]
venue: "arXiv preprint (cs.RO)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.19531v1
aliases: ["CurrentDojo"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.19531v1
  - label: Project
    url: https://current-robotics.com/currentdojo
  - label: Trial recordings and scores
    url: https://huggingface.co/datasets/JeffChen2001/currentdojo-recordings
summary: "Three LLMs that scored within 14 points of one another on tabletop arms came apart by 33 points on Wuji hands and 59 on a Unitree G1 humanoid, where GPT-6.2 Astra led every task. On YAM arms with a mobile base they stayed within 10 points, so leaving the table did not widen the gap by itself."
summary_ko: "탁상 양팔에서 14점 안에 모여 있던 세 LLM의 점수 차는 Wuji Hand에서 33점, Unitree G1 humanoid에서 59점으로 벌어졌고, 두 로봇의 모든 task에서 GPT-6.2 Astra가 1위였다. YAM 양팔을 이동대에 올렸을 때는 차이가 10점에 그쳐, 탁상을 벗어난 것만으로 격차가 커지지는 않았다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, topic.dexterous-manipulation, contribution.benchmark, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, system.rua, family.llm, agent.tool-use, evalcoverage.multi-embodiment-evaluation, evalcoverage.multi-task-evaluation, release.demo-video, access.public-download, repro.per-trial-results]
featured_tags: [system.rua, armmodel.unitree-g1, eefmodel.wuji-hand, evalcoverage.multi-embodiment-evaluation, metric.real-robot-success-rate]
conditions:
  - label: "Fixed-base YAM arms · eight tabletop tasks · seven LLMs"
    source: "§§3.2–3.3, Tables 1, 2 and 6"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, eef.parallel-gripper, family.llm, agent.tool-use, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, action.gripper-command, frame.robot-base-frame, execution.closed-loop, protocol.closed-loop-rollout, scenario.tabletop, scenario.multi-stage, task.grasping, task.button-pressing, task.folding, task.pouring, task.insertion, task.tool-use, object.deformable-object, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.latency]
  - label: "Mobile YAM arms with a wheeled base and lift · four household tasks · six LLMs"
    source: "§§3.2–3.3 and 4.3, Tables 1, 3 and 6"
    tags: [evalenv.real-robot, embodiment.mobile-manipulator, armcount.bimanual, eef.parallel-gripper, family.llm, agent.tool-use, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, action.gripper-command, execution.closed-loop, protocol.closed-loop-rollout, scenario.multi-stage, task.mobile-manipulation, task.pick-and-place, task.wiping, object.partial-observability, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.latency]
  - label: "Tianji M6S arms with Wuji hands · bottle, pen and bulb tasks · three LLMs"
    source: "§§3.2, 4.3 and 5.1–5.3, Tables 1, 5 and 6"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand, morphology.five-finger, family.llm, agent.tool-use, modality.language, modality.proprioception, cameraview.wrist-camera, action.cartesian-pose, action.joint-position, frame.robot-base-frame, execution.closed-loop, protocol.closed-loop-rollout, scenario.tabletop, task.grasping, task.insertion, task.assembly, metric.success-rate, metric.task-score, metric.latency]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "Unitree G1 with parallel grippers · paper ball, washer and obstacle route · three LLMs over the SONIC whole-body controller"
    source: "§§3.2, 4.3 and 5.1–5.3, Tables 1, 4 and 6"
    tags: [evalenv.real-robot, embodiment.humanoid, armmodel.unitree-g1, armcount.bimanual, eef.parallel-gripper, family.llm, agent.tool-use, modality.language, modality.proprioception, cameraview.wrist-camera, cameraview.head-camera, action.cartesian-pose, execution.closed-loop, protocol.closed-loop-rollout, scenario.multi-stage, task.locomotion, task.mobile-manipulation, task.pick-and-place, object.deformable-object, object.articulated-object, metric.success-rate, metric.task-score, metric.latency]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.depth, origin.measured, use.controller-feedback, stage.inference-only]
  - label: "Model ranking on fixed arms compared with hands and humanoid · GPT-6.2 Astra, Gemini 4 Neon, Claude Fable 5.2"
    source: "§§1 and 5.1, Figs. 3–4"
    tags: [evalenv.real-robot, family.llm, evalcoverage.multi-embodiment-evaluation, auditoutcome.ranking-reversal, auditoutcome.performance-gap, metric.task-score]
  - label: "Replay review · late feedback, unverified completion and contact errors"
    source: "§§5.2–5.3, Fig. 5"
    tags: [evalenv.real-robot, family.llm, probe.error-analysis, auditoutcome.failure-mode, metric.latency]
figures:
  - image: /paper/p/2612.19531/images/currentdojo-embodiment-gap.webp
    alt:
      en: "Photos of four real robots above bars of mean task progress for GPT-6.2 Astra, Gemini 4 Neon and Claude Fable 5.2."
      ko: "실물 로봇 네 종의 사진과 그 아래 GPT-6.2 Astra, Gemini 4 Neon, Claude Fable 5.2의 평균 진행 점수 막대."
    caption:
      en: "Read the bars from left to right. The second panel puts YAM arms on a wheeled base and the three models stay close. The separation appears on the hands and the humanoid. The large number under each panel compares only Astra and Neon."
      ko: "왼쪽부터 순서대로 막대를 비교한다. 둘째 칸에서 팔을 바퀴 이동대에 올렸을 때는 세 모델이 여전히 가깝고, 손과 humanoid에서 간격이 벌어진다. 칸마다 아래에 적힌 큰 숫자는 Astra와 Neon의 차이만 나타낸다."
    locator: "Opening figure · PDF p. 1"
    source: https://arxiv.org/pdf/2612.19531v1#page=1
  - image: /paper/p/2612.19531/images/currentdojo-tasks.webp
    alt:
      en: "Photos and instructions for 18 tasks grouped by fixed-base bimanual, mobile bimanual, humanoid and dexterous-hand robots."
      ko: "고정형 양팔, 이동형 양팔, humanoid, dexterous hand로 묶은 18개 task의 사진과 지시문."
    caption:
      en: "No instruction appears under two robots. The paper ball on the stool is the rightmost humanoid task, and the pen and its holder are in the middle of the bottom row."
      ko: "두 로봇에 공통으로 들어간 지시문은 없다. 본문에서 따라가는 종이공은 Humanoid 칸의 오른쪽 끝, 펜과 꽂이는 맨 아래 줄 가운데에 있다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.19531v1#page=2
  - image: /paper/p/2612.19531/images/currentdojo-progress-by-task.webp
    alt:
      en: "Heat map of mean progress for three LLMs on each of the 18 tasks."
      ko: "18개 task별로 세 LLM의 평균 진행 점수를 나타낸 heat map."
    caption:
      en: "Compare the three values in each column. Among the mobile tasks Astra leads apple transfer and Fable leads shark delivery, so the averages stay close. Astra has the highest value in all six humanoid and hand columns."
      ko: "열마다 세 값을 비교한다. 이동형 task에서는 사과 옮기기는 Astra, 상어 인형 옮기기는 Fable이 앞서 평균이 가깝게 유지된다. Humanoid와 손의 여섯 열에서는 모두 Astra가 가장 높다."
    locator: "Fig. 4 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.19531v1#page=6
---

## At a Glance

- **Problem.** Real-robot comparisons of frontier LLMs have mostly used arms with parallel grippers at a table, where the leading models score close together. Those results say little about which model to trust on a walking robot or a multi-finger hand.
- **Contribution.** CurrentDojo runs 18 tasks on four physical robots through a shared control loop: fixed and mobile YAM arms, Tianji M6S arms with Wuji hands, and a Unitree G1 humanoid. Three LLMs attempt every task and five more attempt a subset.
- **Novelty.** Each model commands what its current body offers, from 20 finger-joint angles to a walking velocity combined with a pelvis height. Milestone scores record how far a failed trial got.
- **Evidence.** On the fixed arms, mean progress ran from 50.1 to 64.4 out of 100 with Gemini 4 Neon first. GPT-6.2 Astra led the next-best score by 33.3 points on the hands and 51 on the G1.
- **Limitation.** The hands and the humanoid have three tasks each, with five trials per model on each task. Every robot has its own tasks, so hardware and task difficulty change together.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="en" %}

## Tasks and Protocol

### One paper ball, three outcomes

A soft paper ball sits on a stool. A Unitree G1 with a parallel gripper on each arm has to pick it up and drop it in a bin.

At each decision the model receives the two latest sets of camera views, the measured robot state and a running text summary of what it has observed, requested and been told so far. It answers with a tool call. On the G1, one timed command can combine walking velocity, pelvis height and wrist poses relative to the pelvis. The model can also hand over a footstep plan. SONIC, a controller that tracks whole-body motion, carries the command out. The LLM therefore decides where to stand, how low to crouch and where to place the wrist. New images, robot state and execution status come back once the requested motion has run. [Harness and control interfaces, §3.2][harness]

Points follow the furthest milestone reached: 25 for touching or pushing the ball, 50 for lifting it clear of the stool, 75 for carrying it to the bin opening and 100 for releasing it inside. The same task went three ways. [Scoring rubric, Table 6][table6] · [§4.3][embodiment] · [§5.3][failures] · [Score of each trial][scores]

1. **GPT-6.2 Astra** crouched, gripped the ball and checked the grip through the wrist camera before standing up and placing the ball in the bin. Its five trials scored 100, 100, 100, 100 and 75. The 75 marks a run that got the ball only as far as the bin opening.
2. **Gemini 4 Neon** lined up an open gripper above the ball and crouched. Wrist and head video show the gripper sweeping the ball off the stool in about 0.5 seconds. Neon's median decision in that trial took 56 seconds, so no correction could arrive while the ball was moving. It stood and backed away to try again. Its five trials scored 25, 25, 0, 0 and 0.
3. **Claude Fable 5.2** closed the gripper on the edge of the ball. The paper deformed and slipped out between the fingertips. Its five trials scored 25, 0, 0, 0 and 0.

Averaged, these become 95, 10 and 5 points. Neon's 10 points come from two trials that touched the ball. None of its trials lifted it. Progress and full success have to be read together for this reason.

### What a model controls on each robot

| Robot | What one command can specify | Tasks |
| --- | --- | --- |
| Fixed YAM arms, 14 DoF, parallel grippers | End-effector pose and gripper opening for one or both arms | Eight, including stacking three bowls, loading a toaster and drawing a triangle while bracing the box |
| Mobile YAM arms, 17 DoF, parallel grippers | The same arm commands plus lift height, base displacement and heading | Four: find a toy panda, wipe a cabinet, move an apple to another table, carry a toy shark to a sofa |
| Tianji M6S arms with Wuji hands, 54 DoF | Wrist pose in the base frame, with 20 finger-joint angles per hand or a preset hand shape | Three: stand a bottle in a bin, insert a pen tip first, screw in a bulb until it lights |
| Unitree G1, 31 DoF, parallel grippers | Walking velocity, pelvis height and pelvis-relative wrist poses, or a footstep plan | Three: paper ball to bin, towel to washer, obstacle route to a refrigerator |

[Platforms, Table 1][table1] · [Interfaces, §3.2][harness]

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="en" %}

The pen shows what a hand adds to the problem. The model shapes the fingers and then has to judge from images whether they hold anything. The paper lists camera views and measured robot state as inputs and mentions no tactile or force signal. In one trial Neon judged its grip secure from the cameras. The hand rose 6 cm and the pen stayed on the box. Over five trials per model, Astra inserted the pen four times, Fable once and Neon never. [§5.3][failures] · [Table 5][table5]

Waiting for the model also uses up trial time, which is limited to an amount the paper does not state. CurrentDojo lets a model queue several motions in one reply when the current view is enough to plan them. [JustRUA cuts each motion off after 20 control steps](/paper/p/2611.16009/) for the opposite reason, to force a fresh image before the robot commits further. Queuing saves calls, and it leaves more of the motion running on an older view. [Tool sequencing, §3.2][harness]

### From trials to a score

A score is averaged over the trials of a task, and then over tasks with equal weight. GPT-6.2 Astra, Neon and Fable cover all 18 tasks. Four more models ran only the fixed arms or the fixed and mobile arms, and one ran only the mobile arms, which gives 98 model–task pairs in total. The paper does not print the number of trials behind each pair. The recordings linked from the project page supply it, with one score per video: ten trials per pair on the fixed arms and five on the other robots, 770 altogether. The list also holds 90 trials of GPT-6.3 Astra, a model outside the paper. Averaging the 770 reproduces all 98 success rates and progress scores in Tables 2–5 (my calculation). The paper mentions over 1,000 scored trials, and neither the paper nor the release accounts for the remainder. [§3.3][protocol] · [Tables 2–5][tables] · [Score list][scores]

Two details affect how the rows should be read. Mobile results are scored per goal with retries included, and the recording of one Fable shark delivery joins 13 attempts. The paper also leaves open who assigned the milestones and whether they knew which model was running. [Table 3][table3] · [Score list][scores]

## What the Benchmark Reveals

### The gap opened on the hands and the humanoid

| Physical robot, tasks × trials per model | GPT-6.2 Astra | Gemini 4 Neon | Claude Fable 5.2 | Astra minus Neon, 95% interval |
| --- | --- | --- | --- | --- |
| Fixed YAM arms, 8 × 10 | 56.5 (25.0%) | **64.4** (37.5%) | 50.1 (26.3%) | −7.9 (−17 to 1) |
| Mobile YAM arms, 4 × 5 | **80.0** (60.0%) | 70.0 (45.0%) | 73.8 (50.0%) | +10.0 (−4 to 24) |
| Tianji M6S with Wuji hands, 3 × 5 | **78.3** (66.7%) | 45.0 (33.3%) | 45.0 (20.0%) | +33.3 (7 to 60) |
| Unitree G1, 3 × 5 | **87.3** (60.0%) | 36.3 (13.3%) | 28.7 (6.7%) | +51.0 (36 to 67) |

Each cell gives mean progress out of 100, with the full success rate in parentheses. The tasks are the authors' own. The intervals are my calculation: I resampled the published trial scores 20,000 times within each task. [Tables 2–5][tables] · [Score list][scores]

**Leaving the table does not explain the gap.** The spread between the highest and lowest of the three models was 14.3 points on the fixed arms and 10.0 on the mobile arms, which drive around rooms. It reached 33.3 on the hands, whose three tasks take place on a table, and 58.7 on the G1. Section 5.1 quotes 14, 33 and 59 and skips the mobile figure. Single mobile tasks did separate the models. Astra beat Fable by 50 points on apple transfer, and Fable beat Astra by 25 on shark delivery. These leads point in opposite directions and largely cancel in the mean. On the hands and the G1, Astra had the highest progress on all six tasks, so its leads add up. [§5.1][diverge] · [Fig. 4][fig4]

{% assign progress = page.figures[2] %}
{% include paper-figure.html figure=progress lang="en" %}

**The G1 half of the ranking reversal is the firm one.** The authors report that Neon's lead over Astra on the fixed arms reverses on the hands and the humanoid. Astra's lead on the G1 is far larger than the variation between trials. Its lead on the hands is also positive, with a wide interval. On the fixed arms, the interval around Neon's 7.9-point lead includes zero, so these trials leave open which of the two is better at the table. Neon also used 3.1 times as much active robot time per trial as Astra there. Time can change such a comparison. On a tabletop Franka, [PhAIL scored the same 100 setups at two deadlines](/paper/p/2612.16633/), and Astra's lead over Fable fell from 20 points at four minutes to 8 at eight. My intervals cover repeated trials of these particular tasks. A different choice of three tasks could move the averages further. [§4.3][embodiment]

### Is it the robot or the task?

The two cannot be separated directly, because no task runs on two robots. The task-level scores give some hints. Standing a bottle in a bin with the Wuji hand separated the three models by 20 points, the same spread as stacking bowls with grippers. The spread was 60 for the pen and 50 for the bulb. It also reached 42.5 on color memory, a fixed-arm task of covering three blocks with cups and then uncovering them in a given order. The authors conclude that the gap on the hands grew with the precision a task demanded. [§4.3][embodiment] · [Fig. 4][fig4]

Their breakdown into 30 atomic skills points the same way. On the G1, all three models completed every walking segment they reached. They then completed 100% (Astra), 33% (Neon) and 25% (Fable) of the pickup steps. On the fixed arms, pickup stayed between 87.3% and 95.0% for all three. Across the pen and bulb tasks, Astra completed every alignment step it reached, compared with 28.6% for Neon and 25% for Fable. [§5.2][skills]

These skill rates count only attempts that got as far as the step. On Twist, Fig. 5 gives Neon 100% and Astra 50%. The released bulb scores suggest why. Two of Neon's five trials got as far as turning the bulb and both lit it. Four of Astra's got there and two lit it. Both models finished the task in 40% of trials. [Fig. 5][fig5] · [Table 5][table5]

The chart that puts Astra first in all six capabilities depends on task selection too. Its tool-use points sit at 55, 52.5 and 37.5, which are the scores for triangle drawing alone. Table 6 also lists pack-and-pour under tool use. Averaging the two tasks would put Neon first with 60.3 against Astra's 53.5 (my calculation). [Fig. 3b][fig3] · [Table 6][table6]

### When the model says it is done

On the fixed arms, 41% of the trials that a model ended as complete had in fact failed. The authors trace this to evidence that looks the same after success and failure, as with the pen grip above. Waiting time and cost differ as well. Averaged over the 18 tasks, a call took 13.1 seconds for Astra, 28.5 for Fable and 37.7 for Neon. Inference cost $4.03, $8.85 and $6.27 per trial in the same order. [§5.3][failures] · [§4.2][efficiency]

## Further Analysis

CurrentDojo gives a concrete reason to choose a model on the robot that will run it, and to score completion with a check outside the model. The paper ball adds a design question. Half a second of contact passed inside a decision cycle of nearly a minute, so a somewhat faster model would still have missed it. [In a simulated bicycle ride on a G1](/paper/p/2612.06920/), Claude Opus 5.5 never sent a command before falling in real time, while controllers it had written beforehand ran at 20 Hz. A local grasp check between LLM calls would be a natural addition to this harness. [§5.3][failures]

**Limitation (my reading).** Three tasks and five trials per model stand behind each average for the hands and the humanoid. Conditions also varied slightly. The release labels all ten of Astra's toaster trials `icl` and those of Neon and Fable `standard`, without an explanation in the paper. Neon's five shark deliveries ran at medium reasoning effort, while Astra's and Fable's ran at high. [Fixed-arm list][fixed-list] · [Mobile list][mobile-list]

**Proposed check.** Run bottle standing and pen insertion with the same three models on both the YAM gripper and the Wuji hand, with equal trial counts. A pen gap that stays wide with the gripper would point to the precision of the task, and one that shrinks would point to the hand.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** LLM의 로봇 제어 능력은 주로 parallel gripper를 단 팔로 탁상에서 비교했고, 상위 모델의 점수는 서로 비슷했다. 걷는 로봇이나 다지 손을 어느 모델에 맡길지는 이 결과만으로 알기 어렵다.
- **기여.** CurrentDojo는 실물 로봇 네 종에서 18개 task를 공통 제어 절차로 평가한다. 로봇은 고정형과 이동형 YAM 양팔, Wuji Hand를 단 Tianji M6S 양팔, Unitree G1 humanoid다. LLM 세 개는 모든 task를, 다섯 개는 일부를 수행했다.
- **핵심 설계.** 모델은 로봇마다 다른 명령을 직접 정한다. 손가락 관절 20개의 각도를 고르기도 하고, 걷는 속도와 골반 높이를 함께 지정하기도 한다. 실패한 trial도 어느 단계까지 갔는지 점수로 남는다.
- **검증.** 고정형 양팔의 평균 진행 점수는 100점 만점에 50.1~64.4점이었고 Gemini 4 Neon이 가장 높았다. 손과 G1에서는 GPT-6.2 Astra가 2위를 각각 33.3점, 51점 앞섰다.
- **한계.** 손과 humanoid는 task가 세 개씩이고 모델마다 task당 다섯 번 시도했다. 로봇마다 task가 달라 hardware의 영향과 task 난도의 영향이 섞여 있다.

{% assign overview = page.figures[0] %}
{% include paper-figure.html figure=overview lang="ko" %}

## 과제와 평가 절차

### 같은 종이공을 두고 갈린 세 모델

스툴 위에 부드러운 종이공이 놓여 있다. 양팔에 parallel gripper를 단 Unitree G1이 이 공을 집어 휴지통에 넣어야 한다.

모델은 판단할 때마다 최근 카메라 영상 두 세트, 측정된 로봇 상태, 그리고 지금까지 무엇을 보고 요청했으며 어떤 결과를 받았는지 정리한 텍스트 요약을 받는다. 답은 tool call로 낸다. G1에서는 걷는 속도, 골반 높이, 골반 기준 손목 pose를 시간이 정해진 명령 하나에 함께 담을 수 있다. 발 디딜 위치를 순서대로 지정해도 된다. 명령을 실제 전신 동작으로 옮기는 일은 전신 motion tracking controller인 SONIC이 맡는다. LLM이 정하는 것은 어디에 서서 얼마나 몸을 낮추고 손목을 어디에 둘지다. 요청한 동작이 실행되고 나면 새 영상과 로봇 상태, 실행 결과가 돌아온다. [Harness와 제어 인터페이스, §3.2][harness]

점수는 도달한 단계 중 가장 높은 것을 따른다. 공을 건드리거나 밀면 25점, 스툴에서 들어 올리면 50점, 휴지통 입구까지 옮기면 75점, 안에 떨어뜨리면 100점이다. 세 모델의 시도는 다음과 같이 갈렸다. [채점 기준, Table 6][table6] · [§4.3][embodiment] · [§5.3][failures] · [Trial별 점수][scores]

1. **GPT-6.2 Astra**는 몸을 낮춰 공을 집고, 일어서기 전에 손목 카메라로 제대로 잡혔는지 확인한 뒤 휴지통에 넣었다. 다섯 번의 점수는 100, 100, 100, 100, 75점이다. 75점은 공을 휴지통 입구까지만 옮긴 trial이다.
2. **Gemini 4 Neon**은 벌린 gripper를 공 위에 맞추고 몸을 낮췄다. 손목과 머리 카메라 영상을 보면 이때 gripper가 약 0.5초 만에 공을 스툴 밖으로 쓸어냈다. 이 trial에서 Neon이 한 번 판단하는 데 걸린 시간은 중앙값이 56초여서, 공이 밀려나는 동안 동작을 고칠 수 없었다. Neon은 일어나 뒤로 물러난 다음 다시 집으려 했다. 다섯 번의 점수는 25, 25, 0, 0, 0점이다.
3. **Claude Fable 5.2**는 공의 가장자리를 집었다. 종이가 눌리면서 공이 손끝 사이로 빠져나갔다. 다섯 번의 점수는 25, 0, 0, 0, 0점이다.

평균하면 각각 95점, 10점, 5점이다. Neon의 10점은 공에 닿은 trial 두 번에서 나왔고, 공을 들어 올린 적은 한 번도 없다. 평균 진행 점수를 완전 성공률과 함께 봐야 하는 이유다.

### 로봇마다 모델이 정하는 것

| 로봇 | 명령 하나로 지정할 수 있는 것 | Task |
| --- | --- | --- |
| 고정형 YAM 양팔, 14 DoF, parallel gripper | 한 팔 또는 양팔의 end-effector pose와 gripper를 벌리는 정도 | 8개. 그릇 세 개 쌓기, 토스터에 빵 넣기, 상자를 붙잡고 삼각형 그리기 등 |
| 이동형 YAM 양팔, 17 DoF, parallel gripper | 위의 팔 명령에 lift 높이, base 이동량, 방향 전환을 추가 | 4개. 판다 인형 찾기, 수납장 닦기, 사과를 다른 테이블로 옮기기, 상어 인형을 소파로 옮기기 |
| Tianji M6S 양팔과 Wuji Hand, 54 DoF | Base frame 기준 손목 pose와, 손마다 관절 각도 20개 또는 미리 정한 손 모양 | 3개. 병을 상자에 세우기, 펜촉부터 꽂이에 넣기, 불이 켜질 때까지 전구 돌리기 |
| Unitree G1, 31 DoF, parallel gripper | 걷는 속도, 골반 높이, 골반 기준 손목 pose 또는 발 디딜 위치 | 3개. 종이공을 휴지통에 넣기, 수건을 세탁기에 넣기, 장애물을 지나 냉장고 찾아가기 |

[로봇 구성, Table 1][table1] · [제어 인터페이스, §3.2][harness]

{% assign tasks = page.figures[1] %}
{% include paper-figure.html figure=tasks lang="ko" %}

손을 쓸 때 무엇이 더 어려워지는지는 펜 task에서 드러난다. 모델은 손가락 모양을 정한 다음, 펜이 잡혔는지 영상을 보고 판단해야 한다. 논문이 밝힌 입력은 카메라 영상과 측정된 로봇 상태이고, tactile이나 force 신호에 대한 언급은 없다. 한 trial에서 Neon은 영상을 보고 펜을 확실히 쥐었다고 판단했다. 그러나 손이 6 cm 올라가는 동안 펜은 상자 위에 그대로 남아 있었다. 다섯 번씩 시도한 결과 Astra는 네 번, Fable은 한 번 펜을 꽂았고 Neon은 한 번도 성공하지 못했다. [§5.3][failures] · [Table 5][table5]

모델의 답을 기다리는 시간도 trial의 제한 시간에 들어간다. 제한 시간이 얼마인지는 논문에 나오지 않는다. CurrentDojo는 지금 영상만으로 계획할 수 있는 동작이라면 여러 개를 한 번에 요청할 수 있게 했다. 반대로 [JustRUA는 동작 하나를 20 control step에서 끊어](/paper/p/2611.16009/) 로봇이 더 움직이기 전에 새 영상을 보게 한다. 동작을 묶으면 호출 횟수가 줄지만, 뒤쪽 동작일수록 오래된 영상에 의존한다. [동작 묶음, §3.2][harness]

### 점수를 집계하는 방법

먼저 task 안에서 trial 점수를 평균하고, 이어서 모든 task에 같은 가중치를 주어 평균한다. Astra, Neon, Fable은 18개 task를 모두 수행했다. 나머지 다섯 모델 중 넷은 고정형 양팔만 또는 고정형과 이동형 양팔을, 하나는 이동형 양팔만 맡아 모델과 task의 조합은 모두 98개다. 조합마다 몇 번 시도했는지는 논문에 나오지 않는다. 대신 프로젝트 페이지에 연결된 녹화 자료에 영상별 점수가 있어 횟수를 셀 수 있다. 고정형 양팔은 조합당 10회, 나머지 로봇은 5회로 모두 770회다. 목록에는 논문에 없는 모델인 GPT-6.3 Astra의 trial도 90회 들어 있다. 770회를 평균하면 Tables 2–5에 실린 98개 조합의 성공률과 진행 점수가 모두 그대로 나온다(필자의 계산). 논문은 채점한 trial이 1,000회를 넘는다고 했지만, 나머지가 무엇인지는 논문에도 공개 자료에도 나오지 않는다. [§3.3][protocol] · [Tables 2–5][tables] · [점수 목록][scores]

표를 읽을 때 알아둘 점이 두 가지 더 있다. 이동형 로봇은 재시도를 포함해 목표 단위로 채점한다. Fable이 상어 인형을 옮긴 한 영상에는 시도 13번이 이어져 있다. 또 누가 단계를 판정했는지, 판정자가 모델 이름을 알고 있었는지는 논문에 나오지 않는다. [Table 3][table3] · [점수 목록][scores]

## 벤치마크에서 드러난 차이

### 격차는 손과 humanoid에서 커졌다

| 실물 로봇, task 수 × 모델당 trial 수 | GPT-6.2 Astra | Gemini 4 Neon | Claude Fable 5.2 | Astra − Neon, 95% 구간 |
| --- | --- | --- | --- | --- |
| 고정형 YAM 양팔, 8 × 10 | 56.5 (25.0%) | **64.4** (37.5%) | 50.1 (26.3%) | −7.9 (−17~1) |
| 이동형 YAM 양팔, 4 × 5 | **80.0** (60.0%) | 70.0 (45.0%) | 73.8 (50.0%) | +10.0 (−4~24) |
| Tianji M6S와 Wuji Hand, 3 × 5 | **78.3** (66.7%) | 45.0 (33.3%) | 45.0 (20.0%) | +33.3 (7~60) |
| Unitree G1, 3 × 5 | **87.3** (60.0%) | 36.3 (13.3%) | 28.7 (6.7%) | +51.0 (36~67) |

각 칸은 100점 만점의 평균 진행 점수이고 괄호 안은 완전 성공률이다. Task는 모두 저자들이 만들었다. 95% 구간은 공개된 trial 점수를 task 안에서 20,000번 다시 뽑아 구했다(필자의 계산). [Tables 2–5][tables] · [점수 목록][scores]

**탁상을 벗어났는지로는 격차를 설명할 수 없다.** 세 모델의 최고점과 최저점 차이는 고정형 양팔에서 14.3점, 방 안을 돌아다니는 이동형 양팔에서 10.0점이었다. 반면 탁자 위에서 세 task를 수행한 손에서는 33.3점으로 벌어졌고, G1에서는 58.7점이었다. §5.1은 14점, 33점, 59점을 나란히 제시하면서 이동형의 값은 언급하지 않는다. 이동형에서도 task 하나하나를 보면 차이가 크다. 사과 옮기기는 Astra가 Fable보다 50점 높고, 상어 인형 옮기기는 Fable이 Astra보다 25점 높다. 앞서는 모델이 서로 달라 평균에서는 차이가 대부분 상쇄된다. 손과 G1에서는 여섯 task 모두 Astra의 진행 점수가 가장 높아 차이가 그대로 쌓인다. [§5.1][diverge] · [Fig. 4][fig4]

{% assign progress = page.figures[2] %}
{% include paper-figure.html figure=progress lang="ko" %}

**순위가 뒤집혔다는 주장에서 근거가 탄탄한 쪽은 G1이다.** 저자들은 고정형 양팔에서 Astra를 앞섰던 Neon이 손과 humanoid에서는 뒤처져 순위가 역전됐다고 본다. G1에서 Astra가 Neon을 앞선 폭은 trial 사이의 편차보다 훨씬 크다. 손에서도 Astra가 앞서지만 구간이 넓다. 반면 고정형 양팔에서 Neon이 앞선 7.9점은 구간에 0이 들어간다. 이 횟수로는 탁상에서 둘 중 누가 나은지 가리기 어렵다. 여기서 Neon은 trial마다 로봇을 움직인 시간도 Astra의 3.1배였다. 시간을 얼마나 주느냐에 따라 비교 결과가 달라질 수 있다. [PhAIL이 탁상의 Franka로 같은 장면 100개를 두 제한 시간에서 채점한 결과](/paper/p/2612.16633/)를 보면, Astra와 Fable의 차이는 4분에서 20%p였다가 8분에서 8%p로 줄었다. 필자가 구한 구간은 같은 task를 반복할 때 생기는 편차만 반영한다. 다른 task 세 개를 골랐다면 평균은 더 크게 움직일 수 있다. [§4.3][embodiment]

### 로봇 때문일까, task 때문일까

두 로봇에서 함께 수행한 task가 없어 둘을 직접 나눌 수는 없다. 다만 task별 점수에서 짐작할 수 있는 부분이 있다. Wuji Hand로 병을 세우는 task에서 세 모델의 점수 차는 20점으로, gripper로 그릇을 쌓을 때와 같다. 펜은 60점, 전구는 50점까지 벌어진다. 고정형 양팔로 블록 세 개를 컵으로 덮었다가 정해진 순서로 여는 color memory에서도 42.5점 차이가 났다. 저자들은 손에서 정밀한 동작을 요구하는 task일수록 격차가 커졌다고 해석한다. [§4.3][embodiment] · [Fig. 4][fig4]

동작을 atomic skill 30종으로 나눈 분석도 비슷한 방향을 가리킨다. G1에서 세 모델은 걷기 구간에 들어가면 모두 끝까지 걸었다. 물체를 집는 단계의 성공률은 Astra 100%, Neon 33%, Fable 25%로 갈렸다. 고정형 양팔에서는 집기 성공률이 세 모델 모두 87.3~95.0%였다. 펜과 전구 task에서 물체의 방향을 맞추는 단계는 Astra가 도달한 경우 모두 성공했고, Neon은 28.6%, Fable은 25%였다. [§5.2][skills]

이 성공률은 해당 단계까지 간 시도만 분모로 삼는다. Fig. 5에서 전구를 돌리는 Twist의 성공률은 Neon이 100%, Astra가 50%다. 공개된 점수를 보면 이유를 짐작할 수 있다. Neon은 다섯 번 중 두 번만 전구를 돌리는 단계에 도달했고 두 번 모두 불을 켰다. Astra는 네 번 도달해 두 번 켰다. Task 전체의 성공률은 둘 다 40%다. [Fig. 5][fig5] · [Table 5][table5]

Astra가 여섯 능력 모두에서 1위라는 그래프도 어떤 task를 넣느냐에 영향을 받는다. Tool use 축에 찍힌 55, 52.5, 37.5점은 삼각형 그리기 하나의 점수다. Table 6은 재료를 그릇에 담아 옮겨 붓는 pack-and-pour도 tool use로 분류한다. 두 task를 평균하면 Neon이 60.3점으로 53.5점인 Astra보다 높아진다(필자의 계산). [Fig. 3b][fig3] · [Table 6][table6]

### 모델이 끝났다고 말할 때

고정형 양팔에서 모델이 완료를 선언하고 끝낸 trial 가운데 41%는 실제로 실패였다. 저자들은 성공했을 때와 실패했을 때 똑같아 보이는 단서를 근거로 모델이 완료를 판단한다고 설명한다. 앞에서 본 펜 파지도 그런 경우다. 기다리는 시간과 비용도 모델마다 달랐다. 18개 task 평균으로 호출 한 번에 Astra는 13.1초, Fable은 28.5초, Neon은 37.7초가 걸렸다. Trial당 추론 비용은 같은 순서로 4.03달러, 8.85달러, 6.27달러였다. [§5.3][failures] · [§4.2][efficiency]

## 추가 분석

이 결과를 보면 모델은 실제로 쓸 로봇에서 시험해 고르고, 작업이 끝났는지는 모델의 선언과 별도로 검사하는 편이 안전하다. 종이공 사례는 설계에 관한 질문도 남긴다. 판단 한 번에 1분 가까이 걸리는 동안 접촉은 0.5초 만에 끝났으므로, 모델이 조금 빨라지는 정도로는 같은 실수를 막기 어렵다. [Simulation에서 G1으로 자전거를 탄 실험](/paper/p/2612.06920/)에서도 Claude Opus 5.5는 실시간 조건에서 명령을 한 번도 보내지 못하고 넘어졌지만, 미리 작성해 둔 controller는 20 Hz로 동작했다. CurrentDojo의 harness에도 LLM 호출 사이에 파지를 확인하는 로컬 검사를 넣어 볼 만하다. [§5.3][failures]

**한계(필자의 판단).** 손과 humanoid의 평균은 각각 task 세 개, 모델당 다섯 번의 trial에서 나왔다. 실행 조건에도 작은 차이가 있다. 공개 목록에서 Astra의 토스터 trial 10회는 모두 `icl`, Neon과 Fable은 `standard`로 표시돼 있는데 논문에는 설명이 없다. 상어 인형 옮기기에서 Neon의 다섯 번은 reasoning effort가 medium이었고 Astra와 Fable은 high였다. [고정형 목록][fixed-list] · [이동형 목록][mobile-list]

**확인 제안.** 병 세우기와 펜 꽂기를 YAM gripper와 Wuji Hand 양쪽에서 같은 세 모델로, 같은 횟수만큼 실행해 본다. Gripper로도 펜에서 차이가 크게 유지되면 task의 정밀도가, 차이가 줄어들면 손이 격차를 키웠다고 볼 수 있다.

[harness]: https://arxiv.org/html/2612.19531v1#S3.SS2
[protocol]: https://arxiv.org/html/2612.19531v1#S3.SS3
[efficiency]: https://arxiv.org/html/2612.19531v1#S4.SS2
[embodiment]: https://arxiv.org/html/2612.19531v1#S4.SS3
[diverge]: https://arxiv.org/html/2612.19531v1#S5.SS1
[skills]: https://arxiv.org/html/2612.19531v1#S5.SS2
[failures]: https://arxiv.org/html/2612.19531v1#S5.SS3
[table1]: https://arxiv.org/html/2612.19531v1#S3.T1
[tables]: https://arxiv.org/pdf/2612.19531v1#page=10
[table3]: https://arxiv.org/html/2612.19531v1#A1.T3
[table5]: https://arxiv.org/html/2612.19531v1#A1.T5
[table6]: https://arxiv.org/html/2612.19531v1#A1.T6
[fig3]: https://arxiv.org/html/2612.19531v1#S4.F3
[fig4]: https://arxiv.org/html/2612.19531v1#S4.F4
[fig5]: https://arxiv.org/html/2612.19531v1#A1.F5
[scores]: https://huggingface.co/datasets/JeffChen2001/currentdojo-recordings/blob/1e334f65838229c17a60f77f70b83b1a4345b259/manifest.csv
[fixed-list]: https://huggingface.co/datasets/JeffChen2001/currentdojo-recordings/blob/1e334f65838229c17a60f77f70b83b1a4345b259/fixed-selection.csv
[mobile-list]: https://huggingface.co/datasets/JeffChen2001/currentdojo-recordings/blob/1e334f65838229c17a60f77f70b83b1a4345b259/mobile-selection.csv
