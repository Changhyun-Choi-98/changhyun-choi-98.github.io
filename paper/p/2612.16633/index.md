---
layout: paper-brief
nav_exclude: true
section: paper
title: "PhAIL: Real-Robot Policy Benchmarking from First Principles"
description: "PhAIL adjusts for task difficulty and uneven trial counts. Across 266 real robot tasks, estimated four-minute completion was 95.6% for humans and 81.1% for GPT-6.2 Astra."
paper_id: "arxiv:2612.16633"
permalink: /paper/p/2612.16633/
comment_id: paper-2612.16633
date: '2026-12-11'
last_modified_at: 2026-12-18
published_on: '2026-12-10'
language: en
comments: true
authors: ["Sergey Arkhangelskiy", "Dmitry Matov", "Vladimir Yakunin", "Alexander Sobol"]
affiliations: ["Positronic Robotics"]
venue: "arXiv preprint (cs.RO, cs.AI, cs.LG)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.16633v1
aliases: ["PhAIL", "Physical AI Leaderboard"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.16633v1
  - label: Live leaderboard, videos and trajectory replays
    url: https://phail.ai/
summary: "PhAIL estimates how often each policy finishes the same mix of physical tasks from unequal numbers of trials on different scenes. Across 266 tested DROID tasks, human teleoperators reached 95.6% and GPT-6.2 Astra reached 81.1% within four minutes, while the highest autonomous estimate on two- and three-step tasks was 36.6%."
summary_ko: "PhAIL은 policy마다 시험한 장면과 횟수가 달라도 같은 과제 집합에서의 완료율을 추정한다. 실물에서 시험한 DROID 과제 266종의 4분 내 보정 완료율은 사람 95.6%, GPT-6.2 Astra 81.1%였고, 두세 단계 과제에서 가장 높은 자율 모델의 추정치는 36.6%였다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.robot-learning, topic.robot-manipulation, contribution.benchmark, contribution.method, artifact.benchmark-suite, artifact.evaluation-protocol, goal.sample-efficiency, release.demo-video, repro.per-trial-results]
featured_tags: [bench.phail, artifact.evaluation-protocol, armmodel.franka-research-3, metric.real-robot-success-rate, statistics.paired-trials]
conditions:
  - label: "PhAIL physical DROID leaderboard · 13 systems · whole-task completion within 240 s"
    source: "§4, Table 3 and Fig. 1, 3,788 judged episodes on 1,029 setups, calibrated over 266 tested live tasks"
    tags: [bench.phail, datasetname.droid, resourcerole.evaluation-source, evalenv.real-robot, embodiment.fixed-base-arm, armcount.single-arm, armmodel.franka-research-3, scenario.tabletop, scenario.multi-stage, task.pick-and-place, task.grasping, task.wiping, task.folding, object.deformable-object, object.articulated-object, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.manual-rating, collectionmethod.human-annotation, annotation.success-label, annotation.language-instruction, dataunit.episode, statistics.confidence-interval, statistics.paired-trials, metric.success-rate, metric.sample-count]
  - label: "Physical DROID · human teleoperation reference under the same 240 s deadline"
    source: "§4 and Table 3, 263 rollouts, 262 in multi-policy batches"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, methodrole.baseline, collectionmethod.teleoperation, protocol.manual-rating, metric.success-rate]
  - label: "Physical DROID · four zero-shot LLMs controlling the Franka with a shared prompt and action interface"
    source: "§4, §5.3, Table 3 and Fig. 4a, four LLMs plus a reactive anchor on 100 shared setups"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, family.llm, exposure.zero-shot, access.api-access, modality.language, modality.proprioception, cameraview.multi-view, frame.robot-base-frame, action.cartesian-pose, action.gripper-command, control.impedance-control, execution.action-chunking, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, statistics.paired-trials, statistics.confidence-interval, metric.success-rate, metric.latency]
    sensors:
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.external-camera, origin.measured, use.policy-input, stage.inference-only]
  - label: "Physical DROID · video-backbone policies FLUX-mimic-x and Praxis-1"
    source: "§4 and Tables 3–4, two video-action policies at 240 s"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, family.action-model, system.reactive-policy, methodrole.baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical DROID · world-model policies Cosmos3 Nano and FLUX 3 Action"
    source: "§4 and Tables 3–4, two world-action policies at 240 s"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, family.world-model, family.action-model, system.reactive-policy, methodrole.baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "Physical DROID · π0.5, GR00T N1.7, MolmoAct2 and Galaxea G0.5"
    source: "§4 and Tables 3–4, four VLA checkpoints at 240 s"
    tags: [bench.phail, evalenv.real-robot, armmodel.franka-research-3, family.vla, modelname.pi0-5, modelname.gr00t-n1-7, system.reactive-policy, methodrole.baseline, protocol.closed-loop-rollout, metric.success-rate]
  - label: "RoboLab simulation rollout bank · 120 Franka tasks and nine policies"
    source: "§3.1, 9,960 real-time simulated rollouts"
    tags: [evalenv.simulation, datasource.simulation-data, protocol.closed-loop-rollout, evalcoverage.multi-task-evaluation, metric.success-rate, metric.sample-count]
  - label: "Resampled RoboLab campaigns · estimate completion rates and choose the next batch"
    source: "§§3.2–3.4, Table 2 and Fig. 3, estimator and scheduling comparisons"
    tags: [evalenv.offline-replay, datasource.simulation-data, protocol.offline-evaluation, statistics.confidence-interval, metric.rmse]
  - label: "Recorded physical DROID batches · rate estimation on held-out tasks"
    source: "§5.5, 20 partitions with 70% of tasks for replay and 30% for evaluation"
    tags: [evalenv.offline-replay, datasource.real-world-data, datasetname.droid, protocol.offline-evaluation, exposure.held-out, unseen.unseen-task, statistics.confidence-interval, metric.rmse]
  - label: "Physical DROID posterior · masked checkpoint onboarding with measured episode durations"
    source: "§5.5, Appendix C.2 and Table 8, retrospective scheduling exercise"
    tags: [evalenv.offline-replay, datasource.real-world-data, datasetname.droid, protocol.offline-evaluation]
figures:
  - image: /paper/p/2612.16633/images/phail-batches-leaderboard.webp
    alt:
      en: "Three tabletop scenes, a sparse policy-by-task grid with pass and fail cells, and calibrated completion rates for thirteen systems."
      ko: "세 가지 tabletop 장면, 성공과 실패가 표시된 policy별 과제 표, 13개 시스템의 보정 완료율."
    caption:
      en: "In the middle panel, each filled cell contributes a pass or a fail. The green outline shows a proposed assignment for the next setup. The bars on the right average over 266 tested live tasks in the 289-task catalog."
      ko: "가운데 표에서 실행한 칸은 성공과 실패 모두 점수 추정에 들어간다. 초록 테두리는 다음 장면에 배정할 후보를 나타낸다. 오른쪽 막대는 카탈로그 289종 가운데 실물에서 시험한 현행 과제 266종에 대한 평균이다."
    locator: "Fig. 1 · PDF p. 2"
    source: https://arxiv.org/pdf/2612.16633v1#page=2
  - image: /paper/p/2612.16633/images/phail-deadlines-sim-to-real.webp
    alt:
      en: "Physical completion versus episode deadline, beside a plot of RoboLab versus physical completion for nine shared policies."
      ko: "실물 episode의 제한 시간에 따른 완료율과, 공통 policy 9개에 대한 RoboLab 및 실물 완료율 산점도."
    caption:
      en: "The vertical line marks the 240 s leaderboard deadline. Only the four LLM curves have later observations. On the right, the arrow moves the same GPT-6 Astra along the simulator axis when inference consumes no simulated time."
      ko: "왼쪽 세로선은 리더보드 기준 240초다. 이후까지 관측한 곡선은 네 LLM뿐이다. 오른쪽 화살표는 inference 동안 simulation 시간을 멈출 때 같은 GPT-6 Astra의 가로축 값이 얼마나 움직이는지 보여준다."
    locator: "Fig. 4 · PDF p. 10"
    source: https://arxiv.org/pdf/2612.16633v1#page=10
---

## At a Glance

- **Problem.** A policy tested on an easy set of scenes can outrank a better policy tested on difficult ones. Repeating every old checkpoint on every new task quickly exhausts the robot budget.
- **Contribution.** PhAIL uses overlapping physical trials to estimate each policy's chance of finishing a common set of DROID instructions under the same deadline. Human teleoperation supplies a reference on that scale.
- **Mechanism.** Each pass or fail informs an estimate of policy capability, task difficulty and variation between setups. A scheduler then selects the task and group of policies expected to reduce uncertainty most per minute.
- **Evidence.** In 3,788 judged trials on a Franka FR3, the four-minute calibrated completion rates were 95.6% for teleoperation and 81.1% for GPT-6.2 Astra. No autonomous model exceeded 36.6% on two- and three-step tasks.
- **Limitation.** The physical results come from one facility and one arm type. Some multi-step estimates rest on only eight attempts by a given model.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### What counts as one trial?

Suppose a tabletop operator prepares a marker and a mug. Putting the marker in the mug earns one pass if the robot finishes the instruction before the deadline. Reaching the marker or closing the gripper captures real progress, but each still leaves the instruction unfinished. The operator can record those stages separately. The number that enters the leaderboard is binary. This choice makes a four-minute pass mean the same thing for a cloth fold, a drawer motion and a pick-and-place task. It also gives a fast policy and a language model that waits on an API call the same time budget. [§§2.1–2.2, Table 1](https://arxiv.org/pdf/2612.16633v1#page=3)

The authors filtered DROID's human-labeled episodes to objects their lab could supply, then sampled 314 instructions in proportions reflecting the dataset's verbs. Twenty-five instructions had to be retired when the physical limits became apparent. Large tablecloths outside the arm's reach were a typical reason. Of the 289 tasks left in the catalog, 266 had at least one live trial and 23 were still waiting for a first run. The 3,788 recorded verdicts cover 3,665 trials on live tasks plus 123 earlier trials on retired tasks. All those observations inform the statistical fit. Only the 266 tested live tasks receive weight in the published average. A new catalog entry first affects that average when someone actually tests it. [§4, task sampling](https://arxiv.org/pdf/2612.16633v1#page=7) [Table 3, score definition](https://arxiv.org/pdf/2612.16633v1#page=8)

One physical setup can generate several trials. The Franka FR3 stations used a Robotiq gripper, two angled exterior RGB cameras and a wrist RGB camera. During autonomous runs an operator receives the instruction and resets the props between policies. The orchestrator conceals policy identities and randomizes their order, so a systematic change from the first reset to the last is spread across policies in expectation. Of 1,029 setups, 986 hosted multiple policies and 43 hosted a single policy. An in-room operator recorded the outcome. Independent reviewers also judged anonymized video against task-specific criteria, including how much of a wipe counted and whether a fold was complete. The released analysis used finalized remote judgments on 57% of clips and the in-room judgment on the remaining 43%. [§4, hardware and grading](https://arxiv.org/pdf/2612.16633v1#page=7)

For the four general-purpose LLMs the paper specifies the entire action interface. Each call receives the three RGB views with a three-frame history, the current six-degree-of-freedom wrist pose and gripper state in the robot base frame, and the workspace bounds. Each model uses the same prompt and tools at its provider's medium reasoning setting. It returns a short observation plus one to five target wrist poses and gripper open or close commands. A Cartesian impedance controller executes these before the next image capture. A model can therefore revise its approach on a subsequent call. During inference the robot waits and the physical clock keeps ticking. [§4, zero-shot LLM control](https://arxiv.org/pdf/2612.16633v1#page=8)

### Why does a reference policy join on the fifth setup?

A difficult instruction and an awkward reset can both cause a miss. PhAIL's Rasch model assigns a capability to each policy, a difficulty to each task, and a difficulty offset to each prepared scene, with a common intercept. The probability of a pass is a logistic function of capability minus these difficulty terms. If two systems both fail on one setup, both failures still provide evidence about its difficulty. Zero-mean Gaussian priors keep estimated effects finite even for a policy with no successes yet. The fit learns how much the effects typically vary, averages over setup variation, and aligns each policy's predictions with its observed pass rate after adjustment for its assigned setups. It then averages predicted pass probabilities equally over tested tasks. This gives a heavily repeated task one vote in the final average while its repetitions improve the precision of its estimate. [§§2.2–2.3, Eq. 1 and Proposition 2](https://arxiv.org/pdf/2612.16633v1#page=3)

This model can connect policies that ran on different tasks if the observed policy–task pairs form a connected network. One policy may nevertheless excel at cloth and struggle with drawers while another shows the opposite pattern. For arbitrary specialization, the paper's recovery result requires uniform random task draws for each policy across independent batches. Adaptive selection changes that sampling rule, which is why the authors also check their estimates on held-out tasks. [Proposition 2](https://arxiv.org/pdf/2612.16633v1#page=4)

The authors illustrate scheduling by hiding GPT-6.2 Astra's recorded runs and treating it as a newcomer in a session with an unknown shift in conditions. The other eleven autonomous policies supply historical measurements. In this replay the first four setups run Astra alone on tasks with 15–25 earlier trials apiece. Its first instruction involves the marker and mug, a task with a 45% autonomous pass rate in this scenario. Early passes lead the scheduler to harder tasks, including putting a bottle on a book and moving a wooden block left. The initial question is how capable the new policy is, and each solo trial on an already characterized task helps narrow that estimate. [Appendix C.2](https://arxiv.org/pdf/2612.16633v1#page=16)

At setup five, uncertainty about the new policy has fallen to the scale of the session effect, so the scheduler puts FLUX-mimic-x on the same scene as Astra. The fast reference has an established performance record, so its outcome on the same setup helps interpret Astra's result. The predicted batch time is 173 seconds including preparation. At setup ten, adding Praxis-1 brings the estimate to 219 seconds for the three-policy batch. The scheduler values the expected reduction in completion-rate estimation error per minute of setup and execution time. In this replay it reached an 84.6% estimate after 27 minutes, against the 81.1% full-data estimate. These times describe a scheduling exercise using recorded hardware data and measured durations. The initial physical campaign itself ran in release waves. [§5.5, held-out policy](https://arxiv.org/pdf/2612.16633v1#page=11) [Table 8](https://arxiv.org/pdf/2612.16633v1#page=17)

## What the Benchmark Reveals

### The four-minute board and the tasks behind it

Table 3 covers eight dedicated robot policies, four zero-shot LLMs and trained teleoperators. Its raw percentage uses the trials each system actually received. The calibrated column asks how that system would fare across the same 266 tested live tasks, averaging over setup conditions. The multi-step column comes from a separate fit on two- and three-step tasks. Parentheses preserve the observed successes and attempts for that slice. Across all systems the log contains 317 multi-step runs. The target for the slice average is the 22 tested live multi-step tasks out of 25. [Table 3 and its notes](https://arxiv.org/pdf/2612.16633v1#page=8)

| System on the physical FR3 | All trials | Raw pass rate | Calibrated rate, 95% CI | Multi-step estimate (raw passes/attempts) |
| --- | ---: | ---: | ---: | ---: |
| Human teleoperation | 263 | 95.8% | 95.6% [93.3, 97.8] | 76.9% (19/23) |
| GPT-6.2 Astra | 100 | 81.0% | 81.1% [74.1, 88.0] | 29.5% (2/8) |
| FLUX-mimic-x | 200 | 67.5% | 68.3% [62.5, 74.0] | 36.6% (7/18) |
| Claude Fable 5.2 | 100 | 61.0% | 60.9% [52.3, 69.4] | 10.6% (0/8) |
| π₀.₅ | 252 | 51.6% | 51.7% [46.2, 57.2] | 24.2% (6/23) |

For example, Astra's two multi-step successes in eight attempts give a raw fraction of 25%. The 29.5% estimate averages a fitted distribution over the tested tasks and carries a wide interval of 4.3–54.8%. FLUX-mimic-x completed seven of eighteen attempts, with an interval of 17.4–55.8% around 36.6%. These trials leave considerable uncertainty about which of the two is better on extended instructions. The single-step results show a more specific pattern. On articulated mechanisms, the mean across four video/world-action policies was 50.5%, compared with 27.6% across four VLAs. On thin props the video/world group reached 69.9%, close to Astra's 70.4%. Architecture, training data and pretraining differ across these released checkpoints, so attributing the gap to video pretraining alone would require a controlled comparison. [§§5.1–5.2 and Table 4](https://arxiv.org/pdf/2612.16633v1#page=9)

### What changes when the robot waits another four minutes?

The authors ran all four LLMs and a fast reference on 100 shared physical setups in randomized order. The four LLMs could continue to 480 seconds. Each run therefore yields a verdict at the official four-minute cutoff and another at eight minutes. On the same 100 setups, Astra finished 81 tasks by four minutes and still had 81 at eight minutes, while Fable rose from 61 to 73. The paired lead fell from 20.0 ± 10.0 percentage points to 8.0 ± 9.9 points, using the authors' 95% paired intervals. With the longer deadline the interval includes zero. The catalog fit at eight minutes is a different calculation. Astra's calibrated rate moves from 81.1% to 80.9% as other policies' late successes update the shared task difficulties, even though every one of Astra's successes had already been recorded by four minutes. [§5.3](https://arxiv.org/pdf/2612.16633v1#page=9) [Fig. 4a](https://arxiv.org/pdf/2612.16633v1#page=10)

Timing the first gripper close reveals where part of the difference arises. Median time to first close was 29.7 seconds for GPT-6.2 Astra, 58.2 for Fable and 112.2 for Gemini 4 Neon. Their mean model calls took 5.4, 12.9 and 21.0 seconds respectively. A stopwatch running on the workstation charges the model for every such delay, even during the period before it first attempts a grasp. The fast reactive policies stopped at four minutes, so the eight-minute curves describe only the LLM comparison. [§5.3 and Fig. 4](https://arxiv.org/pdf/2612.16633v1#page=9)

{% assign timing_figure = page.figures[1] %}{% include paper-figure.html figure=timing_figure lang="en" %}

### Checking the estimator in simulation and on recorded hardware batches

RoboLab supplies a reference against which a score estimator can be wrong by a measurable amount. The authors collected 9,960 simulated rollouts across 120 tasks, with ten trials per task for each of eight reactive policies and three per task for GPT-6 Astra. They used the observed per-task rates to sample smaller campaigns. At 75 distinct random tasks per policy with no injected setup shift, shared task calibration gave a root-mean-square error of 3.35 percentage points against the reference rates, versus 3.71 for raw averages. When the catalog grew in a second wave, the original policies' order flipped in 2.4% of campaigns under the calibrated protocol, compared with 8.4% for raw averages. Both could accept the new wave without backfilling old policies. [§3.1](https://arxiv.org/pdf/2612.16633v1#page=5) [§3.3, Table 2](https://arxiv.org/pdf/2612.16633v1#page=6)

On recorded hardware batches, the authors selected from 70% of tested tasks and evaluated against the remaining 30% over 20 random partitions. Active replay at 800 trials reached an error of 6.58 points, below 6.83 points for 1,200 randomly ordered trials. Replay had to keep each recorded batch intact. Its trial savings therefore leave open how much real clock time a scheduler would save when it can choose new groups at the workstation. Simulation serves a different question again when it ranks the policies themselves. Across the nine shared policies, Kendall's rank correlation with physical DROID was 0.42 on the three-run-per-task RoboLab board and 0.50 on the expanded bank. In the 30-second simulator, pausing the clock during inference raised GPT-6 Astra from 0.6% to 48.9%. How a benchmark counts time changes which ability it measures. [§§5.4–5.5, Fig. 4b](https://arxiv.org/pdf/2612.16633v1#page=10) [Hardware replay](https://arxiv.org/pdf/2612.16633v1#page=11)

## Further Analysis

A lab comparing a new checkpoint with an old one can use a familiar, fast reference on the same setup to measure how unusual that day's conditions are. Publishing the raw counts next to the calibrated estimate lets a reader see when an apparent lead rests on just a few completed tasks. [Table 3](https://arxiv.org/pdf/2612.16633v1#page=8) [Appendix C.2](https://arxiv.org/pdf/2612.16633v1#page=16)

**Limitation (authors).** All physical trials used Franka FR3 workstations at one facility, and the first campaigns predate live adaptive dispatch. [§6](https://arxiv.org/pdf/2612.16633v1#page=11)

**Proposed check.** Give the adaptive and random schedulers equal wall-clock budgets at two facilities, retain some common task–policy pairs at both, and compare each scheduler's estimates with independently collected held-out trials. [§6](https://arxiv.org/pdf/2612.16633v1#page=11)

### Related Papers

- [How DRIVE bounds the cost of choosing the wrong policy](/paper/p/2612.13815/)
- [Why better pose prediction can select a weaker policy](/paper/p/2612.26909/)
- [How TwinTrial checks world model rankings against real trials](/paper/p/2612.26425/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 쉬운 장면을 주로 만난 policy가 더 유능한 policy보다 높은 점수를 받을 수 있다. 과제가 하나 늘 때마다 기존 checkpoint 전부를 다시 시험하기에는 로봇 시간이 부족하다.
- **기여.** PhAIL은 일부 과제와 장면을 공유하는 실물 trial을 연결해, 같은 DROID 과제 집합을 같은 시간 안에 끝낼 확률을 추정한다. 같은 장비를 원격 조작한 사람의 완료율도 이 척도에서 비교할 수 있다.
- **핵심 설계.** 성공과 실패로부터 policy 능력, 과제 난도, 장면을 다시 준비할 때 생기는 난도 차이를 추정한다. 다음에는 로봇 시간 1분당 점수의 불확실성을 가장 크게 줄일 과제와 policy 조합을 배정한다.
- **검증.** Franka FR3 실물 trial 3,788회의 판정에서 4분 내 보정 완료율은 사람 95.6%, GPT-6.2 Astra 81.1%였다. 두세 단계 과제에서 자율 모델의 보정 완료율은 최고 36.6%였다.
- **한계.** 한 연구실의 한 로봇 팔 기종에서 얻은 결과다. 두세 단계 과제에서는 일부 모델의 추정치를 뒷받침하는 실제 시도가 여덟 번뿐이다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 한 번의 시도에서 무엇을 성공으로 세나

실험자가 테이블에 마커와 머그잔을 올려두었다고 하자. 마커를 잔 안에 넣으라는 지시는 제한 시간 안에 마커가 잔에 들어가야 성공이다. 팔이 마커까지 다가가거나 gripper를 닫는 데 성공하면 실험자는 그 단계를 기록할 수 있다. 그래도 마감 시각에 마커가 밖에 있다면 리더보드에 들어가는 값은 실패 한 건이다. 이렇게 지시 전체를 하나의 이진 판정으로 바꾸면 천 접기, 서랍 움직이기, 물건 옮기기를 같은 단위로 셀 수 있다. 빠른 reactive policy와 다음 동작을 계산하느라 팔을 세워 두는 언어 모델 모두에게 4분 동안 끝냈는지 묻는 셈이다. [§§2.1–2.2, Table 1](https://arxiv.org/pdf/2612.16633v1#page=3)

저자들은 DROID의 사람이 라벨링한 episode 중 실험실에서 물체를 준비할 수 있는 자료를 추렸다. 그 안에서 원래 데이터의 동사 비율을 따르도록 지시 314종을 뽑았다. 실제로 준비해 보니 팔이 닿는 범위를 벗어난 대형 식탁보처럼 수행에 부적합한 과제가 25종 있었고, 이를 카탈로그에서 제외했다. 남은 289종이 현행 과제다. 이 중 266종은 한 번 이상 실물에서 시험했고 23종은 아직 실행 기록이 없었다. 전체 판정 3,788건은 현행 과제에서 얻은 3,665건과 제외된 과제를 초기에 시험하면서 얻은 123건을 합한 수다. 모형을 맞출 때는 이 123건도 당시 장면과 policy 능력에 관한 관측으로 사용한다. 발표한 완료율을 계산할 때 평균을 내는 대상은 시험 이력이 있는 현행 266종이다. 새 지시를 카탈로그에 넣는 것만으로 기존 점수가 바뀌지는 않는다. [§4, 과제 선정](https://arxiv.org/pdf/2612.16633v1#page=7) [Table 3, 점수의 정의](https://arxiv.org/pdf/2612.16633v1#page=8)

한 번 준비한 장면에서 여러 policy를 시험할 수 있다. DROID 워크스테이션은 Franka FR3 팔과 Robotiq gripper, 비스듬한 두 방향에서 테이블을 보는 외부 RGB 카메라 두 대, 손목 RGB 카메라 한 대를 사용했다. 자율 실행 중 실험자는 어떤 지시를 준비해야 하는지만 보고, policy가 한 번 끝날 때마다 소품을 되돌려 놓는다. 시스템은 policy의 이름을 숨기고 같은 장면에서의 실행 순서를 무작위로 정한다. 매번 완벽하게 똑같이 놓기 어려워도 처음과 마지막 배치의 차이가 특정 policy에만 계속 돌아가는 일을 줄일 수 있다. 장면 배치 1,029건 가운데 986건에서는 여러 policy, 43건에서는 하나의 policy를 실행했다. 현장 실험자가 결과를 기록하고, 별도의 평가자는 익명 영상을 보며 천을 어느 정도 닦아야 하는지, 느슨하게 접힌 천도 인정할지 등 지시별 기준에 따라 판정했다. 논문 시점에 원격 평가가 확정된 영상 57%에는 그 결과를, 나머지 43%에는 현장 판정을 사용했다. [§4, 실물 장비와 판정](https://arxiv.org/pdf/2612.16633v1#page=7)

범용 LLM 네 개에는 같은 prompt와 제어 도구를 주고 각 제공사의 medium reasoning 설정을 썼다. 각 호출에서 모델은 세 카메라의 RGB 영상과 세 프레임의 이력, 로봇 base frame에서의 현재 6-DoF 손목 pose와 gripper 상태, 작업공간 경계를 받는다. 출력은 짧은 관찰 메모, 목표 손목 pose 한 개에서 다섯 개, gripper를 열거나 닫는 명령이다. Cartesian impedance controller가 이 동작 묶음을 실행한 뒤 카메라를 다시 읽는다. 첫 접근에서 위치를 잘못 잡으면 다음 호출에서 새 영상을 보고 보정할 수 있다. 그 사이 모델이 계산하는 동안에는 팔이 멈춰 있고 실물 제한 시간은 계속 흐른다. [§4, zero-shot LLM 제어](https://arxiv.org/pdf/2612.16633v1#page=8)

### 다섯 번째 장면에서 기준 policy를 함께 돌리는 이유

같은 실패라도 지시가 원래 어려웠는지, 물체를 유난히 잡기 힘든 방향으로 놓았는지에 따라 의미가 달라진다. PhAIL의 Rasch 모형은 policy마다 능력, 과제마다 고유 난도, 준비한 장면마다 추가 난도를 둔다. 공통 기준값과 두 난도를 능력에서 뺀 값에 logistic 함수를 적용하면 성공 확률이 된다. 같은 장면에서 두 policy가 똑같이 실패해도 그 장면이 어려웠다는 증거 두 건이 남는다. 평균이 0인 Gaussian prior는 한 번도 성공하지 못한 policy도 유한한 값으로 추정하도록 한다. 능력과 난도의 변동 폭은 관측값으로 학습한다. 장면 변동을 평균 내고 각 policy의 예측을 배치 차이가 반영된 관측 완료율에 맞춘다. 그러면 한 번 이상 시험된 현행 과제 각각에 대해 모든 policy의 성공 확률을 구할 수 있다. 마지막에는 과제마다 같은 가중치를 준다. 자주 실행한 과제는 난도 추정이 더 정밀해지면서도 완료율 계산에서는 다른 과제와 똑같이 한 몫만 차지한다. [§§2.2–2.3, 식 1과 명제 2](https://arxiv.org/pdf/2612.16633v1#page=3)

각 policy가 실행한 과제가 다르더라도 실제로 관측한 policy와 과제의 조합이 하나의 연결된 망을 이루면 이런 비교가 가능하다. 다만 천은 잘 다루지만 서랍에 약한 policy와 반대 성향의 policy가 있을 수 있다. 과제별 강약이 임의로 달라져도 전체 평균을 복원할 수 있다는 논문의 증명은, 독립적인 배치마다 각 policy의 과제를 균등하게 무작위 추출한다는 조건을 둔다. 능동 배정은 이 추출 방식을 바꾸므로 저자들은 따로 떼어 둔 과제에서도 추정 오차를 검증했다. [명제 2](https://arxiv.org/pdf/2612.16633v1#page=4)

저자들은 기록된 GPT-6.2 Astra의 trial을 가린 뒤, 조건이 얼마나 바뀌었는지 모르는 새 실험 세션에 이 모델이 처음 들어온 상황을 재현했다. 나머지 자율 policy 11개의 실행 이력은 남겼다. 첫 네 장면에서는 이미 15~25번씩 시험해 난도를 어느 정도 아는 과제를 골라 Astra만 실행한다. 첫 지시는 마커를 머그잔에 넣기다. 이 재생 조건에서 기존 자율 policy들의 해당 과제 성공률은 45%였다. 성공 관측이 들어오자 스케줄러는 병을 책 위에 올리거나 나무 블록을 왼쪽으로 옮기는 등 기존 성공률이 더 낮은 과제를 배정했다. 처음에는 알려진 과제의 난도에 비해 새 policy가 얼마나 유능한지 모르는 것이 가장 큰 불확실성이다. 그래서 단독 시도를 추가하는 것만으로도 얻는 정보가 많다. [부록 C.2](https://arxiv.org/pdf/2612.16633v1#page=16)

다섯 번째 배치에서는 Astra의 능력에 남은 불확실성이 그날의 세션 조건에서 오는 불확실성과 비슷해져, 스케줄러가 FLUX-mimic-x를 같은 장면에 배정한다. 기존 성능을 아는 빠른 기준 policy가 그 장면에서 어떻게 했는지를 보면 Astra의 결과 중 어디까지가 그날 배치 때문인지 가늠할 수 있다. 준비까지 포함한 두 policy의 예상 배치 시간은 173초였다. 열 번째 배치에서는 Praxis-1도 함께 선택해 세 policy에 219초를 배정했다. 스케줄러의 목적함수는 이렇게 얻을 것으로 기대하는 완료율 추정 오차의 감소를 장면 준비와 실행에 드는 시간으로 나눈다. 이 재생에서는 27분 뒤 Astra 추정치가 84.6%에 도달했고 전체 자료로 계산한 값은 81.1%였다. 이 사례의 시간은 실물 로그와 측정한 소요 시간으로 재구성한 배정 결과다. 원래의 실물 자료는 checkpoint가 공개되는 시점에 맞춰 여러 차례에 걸쳐 수집했다. [§5.5, 실행을 가린 조건](https://arxiv.org/pdf/2612.16633v1#page=11) [Table 8](https://arxiv.org/pdf/2612.16633v1#page=17)

## 벤치마크가 보여주는 결과

### 4분 안에 끝낸 비율과 다단계 과제의 분모

Table 3은 전용 로봇 policy 8개, zero-shot LLM 4개, 숙련된 원격 조작자를 비교한다. 원자료 완료율은 각 시스템이 실제로 배정받은 전체 시도에서 성공이 차지한 비율이다. 보정 완료율은 같은 현행 과제 266종에 같은 가중치를 주고 장면 차이도 평균 냈을 때의 값이다. 다단계 열은 두세 단계 지시만 골라 모형을 다시 맞춘 추정치이고, 괄호 안에는 실제 성공 횟수와 시도 횟수를 썼다. 모든 시스템을 합친 다단계 시도는 317회다. 다단계 보정치를 평균 낼 때는 현행 과제 25종 중 실행 기록이 있는 22종을 대상으로 삼았다. [Table 3과 표 주석](https://arxiv.org/pdf/2612.16633v1#page=8)

| 실물 FR3에서 실행한 시스템 | 전체 시도 | 원자료 완료율 | 보정 완료율과 95% 신뢰구간 | 다단계 추정치 (성공/시도) |
| --- | ---: | ---: | ---: | ---: |
| 사람 원격 조작 | 263 | 95.8% | 95.6% [93.3, 97.8] | 76.9% (19/23) |
| GPT-6.2 Astra | 100 | 81.0% | 81.1% [74.1, 88.0] | 29.5% (2/8) |
| FLUX-mimic-x | 200 | 67.5% | 68.3% [62.5, 74.0] | 36.6% (7/18) |
| Claude Fable 5.2 | 100 | 61.0% | 60.9% [52.3, 69.4] | 10.6% (0/8) |
| π₀.₅ | 252 | 51.6% | 51.7% [46.2, 57.2] | 24.2% (6/23) |

예컨대 Astra는 다단계 과제에서 여덟 번 중 두 번 성공해, 실제 시도의 성공 비율은 25%다. 29.5%는 모형으로 시험된 다단계 과제 전체의 성공 확률을 평균 낸 값이며 95% 신뢰구간은 4.3~54.8%로 넓다. FLUX-mimic-x는 18회 중 7회 성공해 36.6%로 추정됐고 구간은 17.4~55.8%였다. 이 자료만으로 두 모델의 다단계 우열을 세밀하게 가리기는 어렵다. 한 단계 과제에서는 어떤 물체를 다루는지에 따라 차이가 보인다. 서랍과 경첩 같은 관절형 물체에서 video/world-action policy 4개의 평균은 50.5%, VLA 4개의 평균은 27.6%였다. 반면 펜이나 열쇠 같은 얇은 소품을 집을 때는 video/world 그룹 69.9%와 Astra 70.4%가 가까웠다. 공개된 checkpoint들에는 architecture, 학습 자료와 pretraining 방식 차이가 함께 들어 있어 video pretraining 자체의 효과를 분리하려면 이 조건들을 통제한 비교가 필요하다. [§§5.1–5.2, Table 4](https://arxiv.org/pdf/2612.16633v1#page=9)

### 같은 장면에서 4분을 더 기다리면 무엇이 달라지나

저자들은 실물 장면 배치 100개에서 LLM 네 개와 빠른 기준 policy 하나를 무작위 순서로 함께 시험했다. LLM 네 개에는 480초까지 실행을 허용했으므로 같은 trial에서 공식 마감인 4분에 한 번, 8분에 다시 한 번 완료 여부를 읽을 수 있다. 같은 배치 100개에서 Astra가 마친 과제는 4분과 8분 모두 81개였고, Fable은 61개에서 73개로 늘었다. 같은 장면끼리 짝지어 계산한 Astra의 우위는 20.0 ± 10.0%p에서 8.0 ± 9.9%p로 줄었다. 저자들이 보고한 95% 구간을 쓰면 8분에서의 차이에는 0도 포함된다. 한편 카탈로그 전체의 보정치로 보면 Astra는 4분 81.1%에서 8분 80.9%로 소폭 움직인다. Astra가 이미 끝낸 과제 수는 그대로였지만, 다른 policy가 뒤늦게 거둔 성공들이 모형이 공유하는 과제 난도 추정치를 바꿨기 때문이다. [§5.3](https://arxiv.org/pdf/2612.16633v1#page=9) [Fig. 4a](https://arxiv.org/pdf/2612.16633v1#page=10)

실행을 좀 더 잘게 나누면 어디에서 이 시간이 쓰였는지도 보인다. 처음 gripper를 닫기까지 중앙값은 GPT-6.2 Astra가 29.7초, Fable이 58.2초, Gemini 4 Neon이 112.2초였다. 모델 호출 한 번의 평균 시간은 각각 5.4초, 12.9초, 21.0초였다. 첫 파지를 시도하기 전 좌표를 판단하는 시간도 테이블 위 로봇에 주어진 4분에서 빠져나간다. 빠른 reactive policy들은 240초에서 실행을 종료했으므로, 그 이후의 관측에 근거한 8분 비교는 네 LLM에만 적용된다. [§5.3, Fig. 4](https://arxiv.org/pdf/2612.16633v1#page=9)

{% assign timing_figure = page.figures[1] %}{% include paper-figure.html figure=timing_figure lang="ko" %}

### Simulation에서 추정 오차를 재고 실물 로그에서 배정을 재생한 결과

RoboLab에서는 충분한 수의 rollout으로 만든 기준 완료율과, 일부 자료만 본 추정치를 비교할 수 있다. 저자들은 Franka 과제 120종에서 reactive policy 8개를 과제마다 열 번, GPT-6 Astra를 과제마다 세 번 실행해 simulation rollout 9,960개를 모았다. 각 policy가 각 과제에서 실제로 얻은 성공 비율로 작은 평가를 반복 추출했다. 인위적인 장면 차이를 넣지 않고 policy마다 서로 다른 과제 75종을 하나씩 임의로 뽑았을 때 기준 완료율에 대한 평균제곱근오차(RMSE)는 과제 난도를 공유해 보정하면 3.35%p, 원자료 평균을 쓰면 3.71%p였다. 두 차례에 걸쳐 과제와 모델을 추가하는 실험에서는 기존 policy의 순서가 뒤집힌 비율이 보정 모형 2.4%, 원자료 평균 8.4%였다. 두 방법 모두 새 과제가 들어올 때 기존 policy를 다시 실행하지 않은 조건의 결과다. [§3.1](https://arxiv.org/pdf/2612.16633v1#page=5) [§3.3, Table 2](https://arxiv.org/pdf/2612.16633v1#page=6)

별도의 실물 로그 재생에서는 시험한 과제를 무작위로 70%와 30%로 나눴다. 70%에 해당하는 기존 배치 중 다음 배치를 고르고, 그때까지 추정한 각 policy의 완료율이 나머지 30%의 기준값에 얼마나 가까운지 확인했다. 이 분할을 스무 번 반복했을 때 능동 배정은 800회에서 오차 6.58%p를 기록해, 1,200회를 무작위로 배열한 경우의 6.83%p보다 작았다. 재생은 과거에 함께 기록한 배치를 통째로 골라야 하므로, 현장에서 policy 조합부터 새로 짤 때 실제로 절약되는 로봇 시간은 별도로 측정해야 한다. [§5.5, 실물 배치 재생](https://arxiv.org/pdf/2612.16633v1#page=11)

시뮬레이터를 이용해 policy 자체의 순위를 정하면 또 다른 차이가 드러난다. 실물 DROID와 RoboLab에 공통인 policy 9개에서, 두 순위의 일치도를 나타내는 Kendall τ는 과제당 세 번 실행한 RoboLab 보드에서 0.42, 실행 수를 늘린 자료에서도 0.50이었다. 30초짜리 simulation에서 GPT-6 Astra는 inference 동안 시계가 흐를 때 0.6%, 그 시계를 멈출 때 48.9%를 기록했다. 어떤 동작을 만들어 내는 능력과 주어진 물리 시간 안에 그 동작까지 실행하는 능력을 비교하려면, 추론 시간을 어느 시계에 포함했는지부터 알아야 한다. [§5.4, Fig. 4b](https://arxiv.org/pdf/2612.16633v1#page=10)

## 추가 분석

새 checkpoint를 기존 모델과 비교하는 실험실이라면, 성능을 이미 아는 빠른 기준 policy를 같은 장면에 배정해 그날의 배치가 얼마나 이례적이었는지 관측할 수 있다. 보정 완료율 옆에 원자료 성공 횟수를 공개하면, 몇 번의 성공이 다단계 순위의 차이를 만들었는지도 독자가 판단할 수 있다. [Table 3](https://arxiv.org/pdf/2612.16633v1#page=8) [부록 C.2](https://arxiv.org/pdf/2612.16633v1#page=16)

**한계(저자).** 실물 실험은 한 시설의 Franka FR3 워크스테이션에서 이루어졌고, 초기 자료를 수집한 시점은 능동 배정을 실시간으로 적용하기 전이었다. [§6](https://arxiv.org/pdf/2612.16633v1#page=11)

**확인 제안.** 두 시설에서 능동 배정과 무작위 배정에 같은 실물 시간을 주고 일부 과제와 policy 조합을 공통으로 유지한 뒤, 두 방식의 추정치를 독립적으로 수집한 검증 trial과 대조할 수 있다. [§6](https://arxiv.org/pdf/2612.16633v1#page=11)

### 관련 논문

- [DRIVE가 정책 선택에 따른 성능 손실의 상한을 구하는 방법](/paper/p/2612.13815/)
- [자세 예측이 더 정확한 모델이 실제 제어에서는 뒤처진 이유](/paper/p/2612.26909/)
- [TwinTrial이 실물 실험으로 세계 모델의 정책 순위를 검증하는 방식](/paper/p/2612.26425/)
