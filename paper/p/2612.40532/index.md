---
layout: paper-brief
nav_exclude: true
section: paper
title: "WEDex: Can Frontier Models Control Two Dexterous Hands in the Real World?"
description: "WEDex puts seven frontier models in charge of two five-finger robot hands through tool calls. Why did success hold without depth yet fall 13.1 points once camera calibration went too?"
paper_id: arxiv:2612.40532
permalink: /paper/p/2612.40532/
comment_id: paper-2612.40532
date: '2026-12-25'
published_on: '2026-12-24'
language: en
comments: true
authors: ["WorldEngine AI Inc.", "Boqian Li", "Changhao Song", "Jieyu Zhao", "Haonan Chang", "Jiawei Yang", "Di Huang", "Yue Wang"]
affiliations: ["WorldEngine AI Inc."]
venue: "arXiv preprint (cs.RO, cs.AI)"
paper_version: v1
paper_url: https://arxiv.org/abs/2612.40532v1
aliases: ["WEDex"]
resource_links:
  - label: PDF
    url: https://arxiv.org/pdf/2612.40532v1
  - label: Project
    url: https://worldengine.ai/wedex/
  - label: Analysis and trial videos
    url: https://worldengine.ai/wedex/analysis/
  - label: Code
    url: https://github.com/worldEngineDev/WEDex-Harness
summary: "On a real robot with two five-finger hands, the best of seven frontier models succeeded in 45.2% of 330 trials, and nine of 33 tasks were never solved in 70 attempts. Taking depth perception out of the shared harness did not lower success, while taking camera calibration out as well cost a further 13.1 points."
summary_ko: "다섯 손가락 손 두 개를 단 실물 로봇에서 frontier model 일곱 개 중 가장 좋은 GPT-6.3 Astra가 330회 중 45.2%를 성공했고, 33개 task 중 9개는 70회 동안 한 번도 풀리지 않았다. 공용 harness에서 depth perception을 빼도 success rate는 낮아지지 않았지만, camera calibration까지 빼자 13.1%p가 더 떨어졌다."
paper_format: benchmark
paper_tags: [domain.robotics, domain.physical-ai, topic.agentic-robotics, topic.embodied-ai, topic.robot-manipulation, topic.dexterous-manipulation, topic.3d-perception, contribution.benchmark, contribution.empirical-analysis, artifact.benchmark-suite, artifact.evaluation-protocol, system.rua, family.vlm, agent.tool-use, trainstage.training-free, evalcoverage.multi-task-evaluation, release.open-code, release.evaluation-code, release.demo-video, access.public-download, repro.evaluation-script]
featured_tags: [system.rua, eefmodel.wuji-hand-2, armcount.bimanual, metric.real-robot-success-rate, probe.controlled-ablation]
conditions:
  - label: "Full harness · 33 tasks · seven frontier models · 10 trials per model and task"
    source: "§§3.1–3.4 and 4.1–4.2, Tables 1–2, Figs. 1–5"
    tags: [evalenv.real-robot, embodiment.fixed-base-arm, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand-2, morphology.five-finger, family.vlm, agent.tool-use, trainstage.training-free, exposure.zero-shot, modality.language, modality.proprioception, cameraview.multi-view, action.cartesian-pose, action.joint-position, execution.closed-loop, protocol.closed-loop-rollout, protocol.manual-rating, scenario.tabletop, scenario.multi-stage, scenario.long-horizon, scenario.in-hand, task.grasping, task.pick-and-place, task.insertion, task.tool-use, task.in-hand-rotation, task.handover, task.folding, task.button-pressing, object.deformable-object, object.articulated-object, object.tight-tolerance, evalcoverage.multi-task-evaluation, metric.success-rate, metric.task-score, metric.latency, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb-d, cameraview.head-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.proprioception, origin.measured, use.policy-input, stage.inference-only]
  - label: "Without the posture library · 19 core tasks · 5 trials per model and task"
    source: "§§3.5 and 4.4, Table 1, Fig. 8, Table 5"
    tags: [evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand-2, methodrole.ablation, probe.controlled-ablation, action.joint-position, auditoutcome.sensitivity, metric.success-rate, metric.task-score, statistics.confidence-interval, statistics.significance-test]
  - label: "Without depth perception, then without camera calibration · 19 core tasks · 5 trials per model and task"
    source: "§§3.5, 4.4 and 7.1, Table 1, Fig. 8, Table 5"
    tags: [evalenv.real-robot, armcount.bimanual, eef.dexterous-hand, eefmodel.wuji-hand-2, methodrole.ablation, probe.controlled-ablation, auditoutcome.negative-result, auditoutcome.sensitivity, metric.success-rate, metric.task-score, statistics.confidence-interval, statistics.significance-test]
    sensors:
      - [modality.rgb, cameraview.head-camera, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
      - [modality.rgb, cameraview.wrist-camera, site.wrist, origin.measured, use.policy-input, stage.inference-only]
  - label: "Rubric steps · where failed trials stop · estimated step success by tag"
    source: "§§3.6 and 4.3, Figs. 6–7"
    tags: [evalenv.real-robot, probe.error-analysis, auditoutcome.failure-mode, protocol.manual-rating, task.grasping, task.insertion, task.tool-use, metric.task-score]
  - label: "Completion claims · 320 trials per model on 32 tasks · done and give-up calls against the human verdict"
    source: "§4.5, Fig. 9"
    tags: [evalenv.real-robot, agent.self-verification, probe.independent-judge, protocol.manual-rating, auditoutcome.failure-mode, metric.success-rate]
  - label: "Reasoning settings · GPT-6.2 Astra, Claude Fable 5.2 and Gemini 4 Neon · 19 core tasks · 1,045 trials"
    source: "§4.7, Fig. 11, Table 7"
    tags: [evalenv.real-robot, probe.controlled-ablation, auditoutcome.sensitivity, metric.success-rate, metric.latency]
figures:
  - image: /paper/p/2612.40532/images/wedex-decision-loop-and-results.png
    alt:
      en: "A two-armed robot with five-finger hands, three camera views, one model reply with its harness report, and a bar chart of success rates for seven models."
      ko: "다섯 손가락 손을 단 양팔 로봇, 카메라 영상 세 장, 모델의 tool call과 harness의 report, 일곱 모델의 success rate 막대 그래프."
    caption:
      en: "Follow the arrows in panel a. Three images and a state report go to the model, one motion call comes back, and the harness reports what it measured. Panel b lists success over 330 trials per model beside the number of tasks solved at least once and in all ten trials."
      ko: "a에서는 화살표를 따라 읽는다. 영상 세 장과 state report가 모델로 가고, 동작 tool call 하나가 돌아오며, harness가 측정한 결과를 보고한다. b는 모델당 330회의 success rate와 함께 한 번 이상 푼 task 수, 10번 모두 푼 task 수를 보여준다."
    locator: "Fig. 1 · PDF p. 1"
    source: https://arxiv.org/pdf/2612.40532v1#page=1
  - image: /paper/p/2612.40532/images/wedex-one-decision-bread-tongs.png
    alt:
      en: "Three camera views, a text state report, three tool calls with their reports, the next wrist view and a 40-minute timeline of one trial."
      ko: "카메라 영상 세 장, 텍스트 state report, tool call 세 개와 각각의 report, 다음 손목 영상, 한 trial의 40분 timeline."
    caption:
      en: "Read the reply on the right from call 1 to call 3. Two calls turn wrist-image pixels into points on a plane the model chose, and the third lifts the left hand for a new view. On the timeline, white boxes are refused motions and the four markers are the rubric steps as the judge timed them."
      ko: "오른쪽 응답을 1번부터 3번 순서로 읽는다. 앞의 두 tool call은 손목 영상의 pixel을 모델이 고른 평면 위의 점으로 바꾸고, 셋째는 새 시야를 얻으려고 왼손을 들어 올린다. Timeline의 흰 칸은 거부된 동작이고, 표식 네 개는 판정자가 rubric step을 표시한 시각이다."
    locator: "Fig. 3 · PDF p. 6"
    source: https://arxiv.org/pdf/2612.40532v1#page=6
  - image: /paper/p/2612.40532/images/wedex-tasks-by-category.png
    alt:
      en: "Start photos of the 33 tasks in seven categories, each labelled with its successes out of 70 trials."
      ko: "일곱 범주로 묶은 33개 task의 시작 장면 사진과, 사진마다 적힌 70회 중 성공 횟수."
    caption:
      en: "The number on each photo counts successful trials out of 70 with the full harness. Nine tasks show 0. Serving bread with tongs, the first tool-use task, shows 1. The 19 tasks marked core also ran under the ablations."
      ko: "사진 위의 숫자는 full harness에서 70회 중 성공한 trial 수다. 9개 task가 0이고, tool use의 첫 task인 집게로 빵 옮기기는 1이다. core라고 표시된 19개 task는 ablation에서도 수행했다."
    locator: "Fig. 2 · PDF p. 5"
    source: https://arxiv.org/pdf/2612.40532v1#page=5
  - image: /paper/p/2612.40532/images/wedex-where-trials-stop.png
    alt:
      en: "Bar charts of how many of 70 trials completed each rubric step on five hard tasks."
      ko: "어려운 task 다섯 개에서 rubric step마다 70회 중 몇 회가 완료했는지 나타낸 막대 그래프."
    caption:
      en: "Compare the first and second bars of each task. In the padlock, plug and bread tasks most trials pass the first step and the count collapses at the next one. In the scissors and card tasks only about a third of the trials complete the first grasp."
      ko: "Task마다 첫 막대와 둘째 막대를 비교한다. 자물쇠, 플러그, 빵 task에서는 대부분의 trial이 첫 step을 넘기지만 바로 다음 step에서 수가 크게 줄어든다. 가위와 카드 task에서는 첫 파지를 끝낸 trial부터 3분의 1 정도다."
    locator: "Fig. 6 · PDF p. 13"
    source: https://arxiv.org/pdf/2612.40532v1#page=13
  - image: /paper/p/2612.40532/images/wedex-harness-ablations.png
    alt:
      en: "Dot plots of the change in success rate for seven models under three harness ablations, with 95% intervals."
      ko: "세 가지 harness ablation에서 일곱 모델의 success rate 변화와 95% 구간을 나타낸 점 그래프."
    caption:
      en: "Each dot is the change from the full harness on the 19 core tasks and each line a 95% bootstrap interval. The middle panel, without depth, sits around zero. In the left panel Astra 6.3 is the one model to the right of zero."
      ko: "점은 19개 core task에서 full harness 대비 변화이고 선은 95% bootstrap 구간이다. Depth를 뺀 가운데 칸은 0 근처에 모여 있다. 왼쪽 칸에서는 Astra 6.3만 0의 오른쪽에 있다."
    locator: "Fig. 8 · PDF p. 15"
    source: https://arxiv.org/pdf/2612.40532v1#page=15
  - image: /paper/p/2612.40532/images/wedex-reasoning-settings.png
    alt:
      en: "Line chart of success rate by reasoning setting for three models and stacked bars of how the 40 minutes of a trial were spent."
      ko: "세 모델의 reasoning setting별 success rate 꺾은선 그래프와, trial의 40분을 어디에 썼는지 나타낸 누적 막대 그래프."
    caption:
      en: "Panel a plots success at each reasoning setting. Panel b shows the mean minutes per trial spent waiting for replies, executing motions and on everything else. For Fable 5.2 and Neon the dark waiting bar grows with each setting while the motion bar shrinks."
      ko: "a는 reasoning setting별 success rate다. b는 trial당 평균 몇 분을 응답 대기, 동작 실행, 나머지에 썼는지 보여준다. Fable 5.2와 Neon은 setting이 올라갈수록 짙은 색의 대기 막대가 길어지고 동작 막대는 짧아진다."
    locator: "Fig. 11 · PDF p. 18"
    source: https://arxiv.org/pdf/2612.40532v1#page=18
---

## At a Glance

- **Problem.** Tests of frontier models as zero-shot robot controllers mostly run in simulation or with parallel-jaw grippers. The few with five-finger hands cover a handful of tasks.
- **Contribution.** WEDex gives seven models the same 15 tools to drive two five-finger hands on a real robot. A human judge scores every rubric step of 33 tasks, ten trials per model and task.
- **Novelty.** Each ablation deletes one capability from the tools, the prompt and the observations together. Three models also rerun the core tasks at every reasoning setting under the same 40-minute clock.
- **Evidence.** GPT-6.3 Astra succeeded in 149 of 330 trials (45.2%) and solved only 5 tasks in all ten trials. Removing depth did not lower success on 19 core tasks. Removing camera calibration on top of that cost 13.1 points.
- **Limitation.** Every number comes from one robot and one harness. Ablation cells hold five trials each, and without depth the models also fit more decisions into a trial.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

### One success in 70 trials

“Use the kitchen tongs to move the bread from the basket onto the plate, then put the tongs back in the holder.” That sentence is all a model learns about the task. Seven models tried it ten times each on the real robot, and one of the 70 trials succeeded. It belonged to GPT-6.3 Astra. Following that trial shows what a model sees at each decision, what it is allowed to send and who decides the outcome. [Task card](https://arxiv.org/pdf/2612.40532v1#page=30) · [Fig. 3](https://arxiv.org/pdf/2612.40532v1#page=6)

The robot has two seven-joint Marvin M6-S arms. Each carries a Wuji Hand 2 with five fingers and 20 joints under a knit glove. A RealSense D455 above and behind the robot supplies color and depth, and an RGB camera on each wrist looks along the fingers. The paper lists no tactile or force sensor. None of the models was trained on this robot. Between model and hardware sits the harness, the software that writes the prompt, builds each observation, defines the tools and checks every command. [§3.1](https://arxiv.org/pdf/2612.40532v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.40532v1#page=5)

A decision starts with three images and a text state report. The report gives each hand’s posture, joint angles and lowest height above the table. It lists the points the model has located and named. It also keeps a table of measured objects and notes how many robot motions have happened since each measurement. On the wrist images the harness draws the hand’s reference point and a 1 cm scale bar. The model answers with one to six tool calls, and at most one of them may move the robot. The robot stands still while the model thinks. [§3.3](https://arxiv.org/pdf/2612.40532v1#page=6)

There are 15 tools. Five handle perception and memory, three move the arms, four shape the hands, one rewrites a memo, and two end the trial as `done` or `give_up`. No tool picks up an object and no code runs for the model, so every motion is the model’s own choice. For an arm motion the harness builds a joint-space path with waypoints at most 2.5 cm or 8° apart. It checks the path against a CAD model of the robot and the table, the joint limits and the workspace limits, then moves at no more than 2 cm/s. If a check fails, nothing moves and the report names the part that would collide. The harness never plans a route around an obstacle. [Table 1](https://arxiv.org/pdf/2612.40532v1#page=8) · [§3.3](https://arxiv.org/pdf/2612.40532v1#page=7)

{% assign decision = page.figures[1] %}{% include paper-figure.html figure=decision lang="en" %}

Decision 41 shows what a refusal looks like. Astra asked for a left-hand move, and the harness answered that the target was out of reach with that hand orientation. The closest the arm could get was 49% of the way, 9.5 cm and 28° short, with the elbow joint at its limit. Nothing moved. The report suggested turning the hand, using the other hand or choosing a nearer point. The timeline in Fig. 3 marks four refused motions in this trial (my count from the figure). [Appendix B](https://arxiv.org/pdf/2612.40532v1#page=33)

The judge marked the first rubric step, tongs off the holder, about 20 minutes in. The second, bread lifted out of the basket, came shortly before minute 28. I read these times off the Fig. 3 timeline. At decision 59, with 28.6 of the 40 minutes used, the right hand held the tongs with the bread and was lowering them toward the plate. The call asked the motion to stop on contact. The report came back as arrived, 0.5 mm from the target, with the lowest fingertip 10.5 cm above the table. The third step, bread on the plate, was marked at about minute 30. [Fig. 1](https://arxiv.org/pdf/2612.40532v1#page=1) · [Fig. 3](https://arxiv.org/pdf/2612.40532v1#page=6)

Decision 68 came at 32.8 minutes, with the bread on the plate and the tongs still in the right hand. The state report said the right hand was in no library posture. Its thumb and index fingertips were 29 mm apart as measured, against 38 mm as commanded. Reports state what was measured. Astra replied with three calls. Two `locate` calls marked pixels in the left wrist image and projected them onto a plane that Astra itself specified. Neither needed the depth image. The harness returned a circle through the first three points, 0.0277 m across, and then the midpoint of two more points 0.0202 m apart. One pixel covered 0.52 to 0.56 mm. The paper does not say which object the pixels mark. The third call raised the left hand, again with a stop on contact. It arrived 1.9 mm from the target with nothing within 3 cm. The move lifted the hand 25 cm, so its wrist camera now looked down on the tongs and the holder. The model had spent a motion to get a view. [Fig. 3](https://arxiv.org/pdf/2612.40532v1#page=6)

The fourth step, tongs back in the holder, was marked near minute 38, and the trial ended after 77 decisions. A human judge marks each step from the physical outcome and separately records the success criterion, here bread on the plate and tongs in the holder. The model’s own claim is stored apart from that verdict. Across the 70 trials of this task, 54 took the tongs, 8 lifted the bread, 8 left it on the plate and 1 returned the tongs. That one trial is the task’s 1 of 70. [Fig. 6](https://arxiv.org/pdf/2612.40532v1#page=13) · [Appendix C](https://arxiv.org/pdf/2612.40532v1#page=35)

What carries from one decision to the next is mostly text. The conversation restarts every three decisions from a full log of earlier calls and reports, a memo of at most 2,000 characters that the model writes for itself, and the current observation. Images older than that return only if the model asks for them with `recall`. By the end of this trial the log had grown to about 200,000 characters. Nothing carries over between trials. [§3.3](https://arxiv.org/pdf/2612.40532v1#page=9)

### What the judge records and what gets averaged

The benchmark has 33 tasks in seven categories: 8 basic manipulation, 5 precise placement, 6 tool use, 3 in-hand manipulation, 4 bimanual coordination, 5 perception and reasoning, and 2 long-horizon. Each task has an instruction, a reset photo, a rubric of one to eight steps and a separate success criterion. A step names its prerequisites, the steps that must be done before it can be judged. The criterion can fail a trial whose steps all passed. In the drum task, one strike too many does that. In one task the red ball named in the instruction is missing, and the correct ending is to give up. [§3.2](https://arxiv.org/pdf/2612.40532v1#page=4) · [Fig. 2](https://arxiv.org/pdf/2612.40532v1#page=5)

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="en" %}

Seven models ran through their providers’ APIs at the high reasoning setting: GPT-6.3 Astra, GPT-6.2 Astra, GPT-6.2 Sol, Claude Fable 5.2, Claude Opus 5.5, Gemini 4 Neon and Gemini 4 Carbon. A trial lasts 40 minutes with no cap on decisions, and the clock pauses while an API is failing. It ends when the model declares the task done, gives up, runs out of time or causes a safety stop. Trials voided by an outage or a hardware fault are run again until every cell has its valid trials. [§3.4](https://arxiv.org/pdf/2612.40532v1#page=9)

| Condition on the real robot | Tasks × models × trials | What the model has |
| --- | --- | --- |
| Full harness | 33 × 7 × 10 = 2,310 | 15 tools and a prompt of about 62,000 characters |
| Without the posture library | 19 × 7 × 5 = 665 | 12 tools. Fingers move by joint angles or fingertip targets |
| Without depth perception | 19 × 7 × 5 = 665 | 13 tools. No scene scan, height map or clearance report. `locate` still works from two or three views or from a ray onto a plane |
| Without depth or calibration | 19 × 7 × 5 = 665 | 12 tools. Three raw images and `recall`, with no way to turn a pixel into a robot coordinate |
| Other reasoning settings, full harness | 19 tasks × 5 trials per setting, 1,045 in all | GPT-6.2 Astra and Fable 5.2 at low, medium, xhigh and max. Neon at low, medium and xhigh |

The 19 core tasks carry the ablations. Every quantity is computed per task and then averaged with equal weight. Step completion is the mean share of rubric steps completed. Intervals come from a bootstrap that resamples tasks and then trials, and paired tests on per-task differences are adjusted with the Holm method. [Table 1](https://arxiv.org/pdf/2612.40532v1#page=8) · [§3.5](https://arxiv.org/pdf/2612.40532v1#page=10) · [§3.6](https://arxiv.org/pdf/2612.40532v1#page=11)

## What the Benchmark Reveals

### Solved once is not solved every time

| Model on the real robot, full harness | Successes in 330 trials | Success rate (95% CI) | Step completion | Tasks solved at least once | Tasks solved 10 of 10 | Cost per trial |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 149 | 45.2% (31.5–58.5) | 61.5% | 22 | 5 | $25.09 |
| GPT-6.2 Astra | 117 | 35.5% (22.4–49.1) | 49.9% | 21 | 3 | $17.11 |
| GPT-6.2 Sol | 67 | 20.3% (10.3–30.9) | 39.5% | 14 | 1 | $6.24 |
| Claude Fable 5.2 | 59 | 17.9% (7.9–29.4) | 32.9% | 12 | 2 | $7.04 |
| Gemini 4 Neon | 51 | 15.5% (6.7–25.5) | 33.5% | 11 | 1 | $3.85 |
| Claude Opus 5.5 | 30 | 9.1% (2.7–17.3) | 20.6% | 9 | 1 | $3.51 |
| Gemini 4 Carbon | 16 | 4.8% (0.0–12.4) | 18.3% | 3 | 1 | $3.94 |

The 9.7-point gap between the two Astra versions is not significant after Holm adjustment (p = 0.200). Their 11.6-point gap in step completion is significant (95% CI 4.4 to 19.2; p = 0.003). The intervals are wide because the tasks differ so much. Nine of the 33 were never solved in 70 trials, while three balls went into a bin in 49. [Table 2](https://arxiv.org/pdf/2612.40532v1#page=12) · [§4.1](https://arxiv.org/pdf/2612.40532v1#page=11) · [§4.2](https://arxiv.org/pdf/2612.40532v1#page=13)

The authors also report pass@k, the chance that at least one of k trials succeeds, and pass^k, the chance that all k do. For Astra 6.3 over ten trials the two are 66.7% and 15.2%, or 22 tasks against 5. One of those five is the missing-ball task, which every model completed ten times by giving up. The choice of metric can reorder models. Sol 6.2 leads Fable 5.2 at pass@3, 33.1% to 26.4%, and trails it at pass^3, 8.2% to 10.1%. [Fig. 5](https://arxiv.org/pdf/2612.40532v1#page=12) · [§4.2](https://arxiv.org/pdf/2612.40532v1#page=13)

### Where trials stop

{% assign stops = page.figures[3] %}{% include paper-figure.html figure=stops lang="en" %}

The rubric shows how far a failed trial got. Outside the missing-ball task, 965 of 2,240 full-harness trials completed no step at all (43.1%, my calculation). That share ran from 20% of Astra 6.3’s trials to 63% of Carbon’s. Of the 838 failures that got past the first step, 358 first missed an insertion or the use of a held tool and 222 first missed a placement. In the padlock task, 50 of 70 trials took the key out of its box and none got it fully into the keyhole. [§4.3](https://arxiv.org/pdf/2612.40532v1#page=13)

To compare kinds of steps across tasks, the authors tag each step and fit a Rasch model, a logistic model in which success depends on a model’s ability minus a step’s difficulty. A step counts only if its prerequisites were met and enough time was left, defined as the median time that successful completions of that step took. Averaged over the seven models, estimated step success is 58.3% for picking up, 18.2% for insertion, 16.9% for coordinating both hands and 11.9% for deformable objects. Insertion runs from 7.6% for Opus 5.5 to 39.4% for Astra 6.3. These estimates are loose. The data table on the project leaderboard gives Astra 6.3 an interval of 8% to 72% on insertion. [§3.6](https://arxiv.org/pdf/2612.40532v1#page=11) · [Fig. 7](https://arxiv.org/pdf/2612.40532v1#page=13) · [Leaderboard](https://worldengine.ai/wedex/)

The authors suggest that such steps need small corrections during contact, while a model acts in separate decisions with a median reply time of 7.8 to 142 seconds. That is a hypothesis. No condition in the benchmark changes the decision rate while holding everything else fixed. Insertion and tool-use steps also moved by at most 3.9 points under any ablation, so the removed capabilities contribute little to those steps either way. [§7.1](https://arxiv.org/pdf/2612.40532v1#page=21) · [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15)

### What did removing depth actually remove?

Each ablation deletes one group of capabilities from the tools, their descriptions, the prompt and the observations, and adds nothing in its place. An automated check confirms that no mention of the removed capability remains. The 19 core tasks, the seven models and the 40-minute clock stay fixed, and each condition is compared with the full harness task by task. [§3.5](https://arxiv.org/pdf/2612.40532v1#page=10) · [§4.4](https://arxiv.org/pdf/2612.40532v1#page=14)

{% assign ablations = page.figures[4] %}{% include paper-figure.html figure=ablations lang="en" %}

| Real robot · 19 core tasks · seven models | Successes | Change in success rate (95% CI; Holm-adjusted p) |
| --- | ---: | --- |
| Full harness | 384 of 1,330 (28.9%) | Reference |
| Without the posture library | 147 of 665 (22.1%) | −6.8 points (−12.9 to −1.9; p = 0.010) |
| Without depth perception | 207 of 665 (31.1%) | +2.3 points (−2.7 to +6.8; p = 0.314) |
| Without depth or calibration | 120 of 665 (18.0%) | −10.8 points (−16.6 to −5.6; p = 0.001) |
| Calibration alone, the fourth row against the third | 665 against 665 trials | −13.1 points (−19.4 to −7.2; p = 0.001) |

The depth row does not show that depth is useless. Removing depth also removes the height map and the clearance report that the harness computes around every motion. Execution time per decision fell by 18 to 31% and observation time by half, while reply times changed little. Every model therefore made more decisions inside the same 40 minutes. The three GPT models made 25 to 28% more, and Astra 6.3 went from 64.7 to 80.6 per trial. The models also kept a way to get 3D points. They could mark one point in two calibrated views or send a pixel ray onto a plane, which is what both `locate` calls in decision 68 did. The +2.3 points are the net of less information and more decisions under a wall clock. The authors offer the extra decisions only as a possible explanation. [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15) · [§7.1](https://arxiv.org/pdf/2612.40532v1#page=21)

The calibration contrast is cleaner. Depth is off in both conditions, so neither computes a height map or a clearance report. What differs is everything derived from the camera-to-robot calibration: `locate` in any form, targets given as located points and the marks on the wrist images. Success fell by 13.1 points, and it fell for all seven models, by 6.3 to 15.8 points. Left with no way to turn a pixel into a robot coordinate, the three GPT models looked back at earlier images about twice as often. Astra 6.3 made 43 `recall` calls per 100 decisions against 19. The paper gives no decision counts for this last condition, so the two rows may still differ in pace. [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15) · [§3.5](https://arxiv.org/pdf/2612.40532v1#page=10)

The posture library is a set of 17 named hand shapes that a model selects with at most one parameter. Without it, success fell by 6.8 points on average, and estimated success on small-object steps fell by 26.2 points. Astra 6.3 went the other way, from 117 of 190 trials (61.6%) to 68 of 95 (71.6%). Its difference from the other six models is 19.6 points (95% CI +7.2 to +31.7; Holm-adjusted p = 0.016). With the full harness it already set finger joint angles directly 4.8 times per trial, against 0.3 to 1.2 for each other model. [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15) · [Table 5](https://arxiv.org/pdf/2612.40532v1#page=39)

A simulated study points the same way on calibration. In [HexaShell’s RoboDojo ablation, a code-writing agent without geometry helpers solved 264 episodes with camera calibration and 169 without it](/paper/p/2610.23479/). That agent rebuilt the ray casting in its own code. WEDex runs no model-written code, so once calibration is gone nothing can stand in for it. Putting the two results side by side is my reading. [§7.1](https://arxiv.org/pdf/2612.40532v1#page=21)

### Done, given up or out of time

| Model · 320 full-harness trials on 32 tasks | Said done, judged success | Said done, judged failure | Gave up | Ran out of time | Wrong done claims |
| --- | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 132 | 7 | 52 | 127 | 7 of 139 (5.0%) |
| GPT-6.2 Astra | 104 | 10 | 75 | 131 | 10 of 114 (8.8%) |
| GPT-6.2 Sol | 53 | 17 | 117 | 133 | 17 of 70 (24.3%) |
| Claude Fable 5.2 | 47 | 15 | 197 | 61 | 15 of 62 (24.2%) |
| Gemini 4 Neon | 36 | 1 | 4 | 277 | 1 of 37 (2.7%) |
| Claude Opus 5.5 | 19 | 14 | 280 | 7 | 14 of 33 (42.4%) |
| Gemini 4 Carbon | 4 | 0 | 2 | 311 | 0 of 4 |

Seven trials that ended in a safety stop are not shown: two each for Astra 6.3 and Neon and three for Carbon. [Fig. 9](https://arxiv.org/pdf/2612.40532v1#page=16)

Models said done in 459 trials, and the judge scored 64 of those as failures. Opus 5.5 was wrong in 14 of its 33 claims and Neon in 1 of 37. The endings differ as much as the accuracy. Opus 5.5 gave up in 280 of 320 trials, while Neon and Carbon ran out of time in 277 and 311. Giving up rarely threw away a success. Of 727 give-ups, two had completed the task. The opposite error also occurred: 24 trials completed the task without a claim, 22 of them at the time limit. In one, Fable 5.2 typed 64488 for the number 6481, deleted back to 64 and retyped the rest as the clock ran out. [§4.5](https://arxiv.org/pdf/2612.40532v1#page=16) · [Fig. 13](https://arxiv.org/pdf/2612.40532v1#page=20)

The system prompt template in the public repository tells the model to call `done` only after checking the result in the images and says that a wrong claim counts as a failure. By the authors’ own account the closest concurrent evaluation is [CurrentDojo, which ran three Wuji-hand tasks at five trials per model and found 41% of done claims wrong on its fixed gripper arms](/paper/p/2612.19531/). WEDex puts 320 trials per model behind the same question, and the answer depends on the model. Neon was wrong in 2.7% of its claims and Opus 5.5 in 42.4%. [Prompt template at the pinned commit](https://github.com/worldEngineDev/WEDex-Harness/blob/e3291b7e418788849176f5ae981e43bd624fcba2/prompts/system.v4.md) · [§2](https://arxiv.org/pdf/2612.40532v1#page=4)

### Thinking and moving share 40 minutes

{% assign reasoning = page.figures[5] %}{% include paper-figure.html figure=reasoning lang="en" %}

A higher reasoning setting buys longer thought out of the same 40 minutes. Three models reran the 19 core tasks at their other settings with five trials per task and setting. GPT-6.2 Astra kept its replies short, with a median of 7.9 seconds at low and 13.3 at max. It scored 30.5% at low and between 36.8% and 52.6% at the four higher settings. Fable 5.2 rose from 9.5% at low to 25.3% at high and fell back to 9.5% at max. Its median reply grew from 22.6 to 121.4 seconds, and its decisions per trial fell from 35.0 to 8.7. Neon dropped with every step up, from 27.4% at low to 8.4% at xhigh, where it ran out of time in 83 of 95 trials. [§4.7](https://arxiv.org/pdf/2612.40532v1#page=17) · [Table 7](https://arxiv.org/pdf/2612.40532v1#page=40)

The limit itself shapes the scores. Counting only successes reached by minute 30 would give Astra 6.3 28.8% in place of 45.2% and Neon 6.1% in place of 15.5%. With the full harness, waiting for replies took 28.4% of a trial for Astra 6.3 and 70.5% for Carbon. A shorter test shows the same dependence. [PhAIL scored 100 tabletop setups at four and at eight minutes, and GPT-6.2 Astra’s lead over Fable 5.2 shrank from 20 points to 8](/paper/p/2612.16633/). [§4.6](https://arxiv.org/pdf/2612.40532v1#page=16) · [§7.1](https://arxiv.org/pdf/2612.40532v1#page=21)

## Further Analysis

WEDex asks how far a general model gets with ten fingers when every motion is its own choice. Two design choices are worth reusing. Deleting a capability from the tools, the prompt and the observations together means a model is never offered something it cannot use. Estimating step success only from steps whose prerequisites were met with time left keeps trials that never reached a step from counting against it. [§3.5](https://arxiv.org/pdf/2612.40532v1#page=10) · [§3.6](https://arxiv.org/pdf/2612.40532v1#page=11)

The harness is public under an MIT license with a simulated keyboard demo and the task cards. Its README lists 18 preset postures, one more than the 17 in the paper. [Repository at the pinned commit](https://github.com/worldEngineDev/WEDex-Harness/tree/e3291b7e418788849176f5ae981e43bd624fcba2)

**Limitation (authors).** One type of robot with one type of hand produced every result. Ten trials per model and task, and five per ablation cell or reasoning setting, leave differences on a single task inconclusive. The ablations cover the 19 core tasks only. Another prompt, tool set or context policy could change the success rates and the order of the models. [§7.2](https://arxiv.org/pdf/2612.40532v1#page=22)

**Limitation (my reading).** The depth ablation changes two things at once, what a model knows and how many decisions fit into 40 minutes. The paper reports no decision counts for the condition without depth or calibration. It also leaves open whether the judge knew which model was running, whether more than one person scored a trial, and in what order models and conditions ran. [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15) · [Appendix C](https://arxiv.org/pdf/2612.40532v1#page=35)

**Proposed check.** The authors record every request, reply and tool call. Rescore the full and no-depth conditions at matched decision counts, for example successes reached within the first 60 decisions, next to the 40-minute result. If the no-depth condition falls behind at matched decisions, the extra decisions were hiding a loss of information. If it stays level, the depth reports were not helping these models.

### Related Papers

- [What happened on RoboDojo when Robo-Pi removed spatial helpers but kept depth and calibration](/paper/p/2612.38661/)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** Frontier model을 zero-shot 로봇 제어기로 평가한 연구는 대부분 simulation이나 parallel-jaw gripper를 썼다. 다섯 손가락 손을 쓴 실물 평가는 task가 몇 개에 그쳤다.
- **기여.** WEDex는 일곱 모델에 같은 tool 15개를 주고 실물 로봇의 다섯 손가락 손 두 개를 조종하게 한다. 33개 task를 모델마다 10번씩 수행하며, 사람이 rubric의 step을 하나씩 판정한다.
- **Novelty.** Ablation마다 기능 하나를 tool, prompt, observation에서 함께 지운다. 세 모델은 같은 40분 제한 안에서 reasoning setting을 모두 바꿔 가며 core task를 다시 수행했다.
- **검증.** GPT-6.3 Astra는 330회 중 149회(45.2%) 성공했지만 10번 모두 성공한 task는 5개뿐이다. 19개 core task에서 depth를 빼도 success rate는 낮아지지 않았고, 거기서 camera calibration까지 빼자 13.1%p 떨어졌다.
- **한계.** 모든 수치가 로봇 한 종과 harness 하나에서 나왔다. Ablation은 모델과 task마다 다섯 번씩이고, depth를 뺀 조건에서는 trial 하나에 들어가는 decision 수도 함께 늘었다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

### 70번 가운데 한 번의 성공

모델이 이 task에 대해 받는 정보는 “Use the kitchen tongs to move the bread from the basket onto the plate, then put the tongs back in the holder.”라는 지시문 한 문장이 전부다. 집게로 바구니의 빵을 접시에 옮기고 집게를 거치대에 돌려놓으라는 내용이다. 일곱 모델이 실물 로봇에서 10번씩 시도했고, 70번 가운데 성공은 GPT-6.3 Astra의 trial 하나뿐이었다. 이 trial을 따라가면 모델이 decision마다 무엇을 보고, 무엇을 보낼 수 있으며, 결과를 누가 판정하는지 알 수 있다. [Task card](https://arxiv.org/pdf/2612.40532v1#page=30) · [Fig. 3](https://arxiv.org/pdf/2612.40532v1#page=6)

로봇은 7관절 Marvin M6-S 팔 두 개로 이루어진다. 팔마다 손가락 다섯 개에 관절이 20개인 Wuji Hand 2를 달았고, 손에는 니트 장갑을 씌웠다. 로봇 뒤쪽 위에 놓인 RealSense D455가 color와 depth를 제공하고, 양 손목의 RGB 카메라는 손가락이 향하는 방향을 본다. 논문에 tactile sensor나 force sensor는 나오지 않는다. 어떤 모델도 이 로봇으로 학습하지 않았다. 모델과 로봇 사이에는 harness가 있다. Harness는 prompt를 쓰고, observation을 만들고, tool을 정의하고, 모든 명령을 실행 전에 검사하는 소프트웨어다. [§3.1](https://arxiv.org/pdf/2612.40532v1#page=4) · [§3.3](https://arxiv.org/pdf/2612.40532v1#page=5)

Decision은 모델이 observation을 받고 한 번 응답하는 단위다. 모델은 영상 세 장과 텍스트 state report를 받는다. State report에는 손마다 posture, 관절 각도, 탁자에서 가장 낮은 손끝까지의 높이가 적혀 있다. 모델이 위치를 재고 이름을 붙인 점들도 나열된다. 측정한 물체의 표에는 측정한 뒤 로봇이 몇 번 움직였는지도 함께 적힌다. 손목 영상에는 harness가 손의 reference point와 1 cm 길이의 scale bar를 그려 넣는다. 모델은 tool call 1~6개로 답하며, 그중 로봇을 움직이는 것은 하나까지만 허용된다. 모델이 생각하는 동안 로봇은 멈춰 있다. [§3.3](https://arxiv.org/pdf/2612.40532v1#page=6)

Tool은 15개다. 다섯 개는 perception과 기억, 세 개는 팔 동작, 네 개는 손 모양을 맡고, 하나는 메모를 고쳐 쓰며, 나머지 둘인 `done`과 `give_up`은 trial을 끝낸다. 물체를 집어 주는 tool도, 모델 대신 실행되는 코드도 없어서 모든 동작을 모델이 직접 정한다. 팔 동작을 요청받으면 harness는 waypoint 간격이 2.5 cm 또는 8° 이하인 joint-space 경로를 만든다. 이 경로를 로봇과 탁자의 CAD 모델, 관절 한계, 작업 영역 한계와 대조한 다음 2 cm/s 이하로 움직인다. 검사를 하나라도 통과하지 못하면 로봇은 움직이지 않고, report에 충돌할 부위가 적힌다. Harness가 장애물을 피해 돌아가는 경로를 대신 찾아 주지는 않는다. [Table 1](https://arxiv.org/pdf/2612.40532v1#page=8) · [§3.3](https://arxiv.org/pdf/2612.40532v1#page=7)

{% assign decision = page.figures[1] %}{% include paper-figure.html figure=decision lang="ko" %}

Decision 41은 동작이 거부될 때 무엇이 돌아오는지 보여준다. Astra가 왼손 이동을 요청하자 harness는 그 손 방향으로는 목표에 닿을 수 없다고 답했다. 팔이 갈 수 있는 가장 가까운 지점은 경로의 49%였고, 목표까지 9.5 cm와 28°가 모자랐으며 팔꿈치 관절이 한계에 있었다. 로봇은 움직이지 않았다. Report는 손을 다른 방향으로 돌리거나, 반대쪽 손을 쓰거나, 더 가까운 점을 고르라고 제안했다. Fig. 3의 timeline에는 이 trial에서 거부된 동작이 네 번 표시되어 있다(그림에서 필자가 센 값). [Appendix B](https://arxiv.org/pdf/2612.40532v1#page=33)

판정자는 약 20분에 rubric의 첫 step인 집게를 거치대에서 꺼내기를 표시했다. 둘째 step인 빵을 바구니에서 들어 올리기는 28분 직전에 표시됐다. 두 시각은 Fig. 3의 timeline에서 필자가 읽은 값이다. 40분 중 28.6분이 지난 decision 59에서 오른손은 빵을 집은 집게를 쥐고 접시 쪽으로 내려가고 있었다. 이 tool call은 접촉하면 멈추라는 옵션을 켰다. Report에는 도착했고, 목표와의 오차는 0.5 mm, 가장 낮은 손끝은 탁자 위 10.5 cm라고 적혔다. 셋째 step인 빵을 접시에 놓기는 약 30분에 표시됐다. [Fig. 1](https://arxiv.org/pdf/2612.40532v1#page=1) · [Fig. 3](https://arxiv.org/pdf/2612.40532v1#page=6)

Decision 68은 32.8분에 시작됐다. 빵은 접시에 있고 집게는 아직 오른손에 있었다. State report는 오른손이 library에 있는 posture가 아니라고 적었다. 엄지와 검지 손끝 사이는 측정값이 29 mm, 명령값이 38 mm였다. Report는 명령한 값이 아니라 측정한 값을 알려 준다. Astra는 tool call 세 개로 답했다. 앞의 두 `locate`는 왼쪽 손목 영상의 pixel을 찍고, Astra가 직접 지정한 평면에 투영했다. 두 호출 모두 depth 영상을 쓰지 않았다. Harness는 처음 세 점을 지나는 지름 0.0277 m의 원을 돌려주었고, 이어서 0.0202 m 떨어진 두 점의 중점을 돌려주었다. Pixel 하나는 0.52~0.56 mm에 해당했다. 이 pixel들이 어느 물체를 가리키는지는 논문에 나오지 않는다. 셋째 tool call은 왼손을 들어 올렸고, 이번에도 접촉하면 멈추게 했다. 왼손은 목표에서 1.9 mm 떨어진 곳에 도착했고 3 cm 안에는 아무것도 없었다. 이 동작으로 왼손이 25 cm 올라가면서 손목 카메라가 집게와 거치대를 위에서 내려다보게 됐다. 모델은 동작 한 번을 시야를 얻는 데 쓴 셈이다. [Fig. 3](https://arxiv.org/pdf/2612.40532v1#page=6)

넷째 step인 집게를 거치대에 돌려놓기는 38분 무렵에 표시됐고, trial은 decision 77번 만에 끝났다. 판정자는 실제 물리적 결과를 보고 step을 하나씩 표시하며, success criterion은 따로 기록한다. 이 task의 criterion은 빵이 접시에 있고 집게가 거치대에 있는 것이다. 모델이 스스로 내린 완료 선언은 판정과 별도로 저장된다. 이 task의 70회 가운데 54회가 집게를 꺼냈고, 8회가 빵을 들어 올렸고, 8회가 빵을 접시에 놓았고, 1회가 집게를 돌려놓았다. 그 한 번이 이 task의 70회 중 1회다. [Fig. 6](https://arxiv.org/pdf/2612.40532v1#page=13) · [Appendix C](https://arxiv.org/pdf/2612.40532v1#page=35)

한 decision에서 다음 decision으로 넘어가는 것은 대부분 텍스트다. 대화는 decision 세 번마다 새로 시작한다. 이때 이전의 모든 tool call과 report를 담은 log, 모델이 직접 쓰는 2,000자 이하의 메모, 현재 observation이 주어진다. 그보다 오래된 영상은 모델이 `recall`로 요청해야만 다시 볼 수 있다. 이 trial이 끝날 무렵 log는 약 200,000자까지 늘었다. Trial 사이에는 아무것도 이어지지 않는다. [§3.3](https://arxiv.org/pdf/2612.40532v1#page=9)

### 판정자가 남기는 것과 평균하는 방법

벤치마크는 일곱 범주의 33개 task로 이루어진다. Basic manipulation 8개, precise placement 5개, tool use 6개, in-hand manipulation 3개, bimanual coordination 4개, perception and reasoning 5개, long-horizon 2개다. Task마다 지시문, 초기 장면 사진, step이 1~8개인 rubric, 그리고 별도의 success criterion이 있다. Step에는 그 step을 판정하기 전에 끝나 있어야 하는 선행 step이 지정된다. 모든 step을 통과해도 criterion에서 실패할 수 있다. 북을 세 번 치는 task에서는 한 번 더 치면 실패다. 한 task는 지시문이 말하는 빨간 공이 장면에 없으며, 포기하는 것이 정답이다. [§3.2](https://arxiv.org/pdf/2612.40532v1#page=4) · [Fig. 2](https://arxiv.org/pdf/2612.40532v1#page=5)

{% assign tasks = page.figures[2] %}{% include paper-figure.html figure=tasks lang="ko" %}

일곱 모델은 GPT-6.3 Astra, GPT-6.2 Astra, GPT-6.2 Sol, Claude Fable 5.2, Claude Opus 5.5, Gemini 4 Neon, Gemini 4 Carbon이며, 각 제공사의 API에서 high reasoning setting으로 호출했다. Trial은 40분이고 decision 수에는 제한이 없다. API가 실패하는 동안에는 시계가 멈춘다. Trial은 모델이 완료를 선언하거나, 포기하거나, 시간이 다 되거나, safety stop이 걸리면 끝난다. API 장애나 장비 고장으로 무효가 된 trial은 칸마다 유효한 trial 수가 찰 때까지 다시 수행했다. [§3.4](https://arxiv.org/pdf/2612.40532v1#page=9)

| 실물 로봇 조건 | Task × 모델 × trial | 모델에 주어지는 것 |
| --- | --- | --- |
| Full harness | 33 × 7 × 10 = 2,310 | Tool 15개와 약 62,000자의 prompt |
| Posture library 제거 | 19 × 7 × 5 = 665 | Tool 12개. 손가락은 관절 각도나 손끝 목표로만 움직인다 |
| Depth perception 제거 | 19 × 7 × 5 = 665 | Tool 13개. 장면 scan, height map, clearance report가 없다. `locate`는 두세 시점이나 평면에 쏜 ray로는 계속 쓸 수 있다 |
| Depth와 calibration 제거 | 19 × 7 × 5 = 665 | Tool 12개. 원본 영상 세 장과 `recall`만 남고, pixel을 로봇 좌표로 바꿀 방법이 없다 |
| 다른 reasoning setting, full harness | 19개 task × setting당 5회, 모두 1,045회 | GPT-6.2 Astra와 Fable 5.2는 low, medium, xhigh, max. Neon은 low, medium, xhigh |

Ablation은 19개 core task에서 수행했다. 모든 값은 task별로 먼저 구한 뒤 같은 가중치로 평균한다. Step completion은 rubric의 step 가운데 완료한 비율의 평균이다. 구간은 task를 다시 뽑고 그 안에서 trial을 다시 뽑는 bootstrap으로 구했고, task별 차이에 대한 paired test는 Holm 방법으로 보정했다. [Table 1](https://arxiv.org/pdf/2612.40532v1#page=8) · [§3.5](https://arxiv.org/pdf/2612.40532v1#page=10) · [§3.6](https://arxiv.org/pdf/2612.40532v1#page=11)

## 벤치마크에서 드러난 차이

### 한 번 푸는 것과 매번 푸는 것

| 실물 로봇의 모델, full harness | 330회 중 성공 | Success rate (95% CI) | Step completion | 한 번 이상 푼 task | 10번 모두 푼 task | Trial당 비용 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 149 | 45.2% (31.5–58.5) | 61.5% | 22 | 5 | $25.09 |
| GPT-6.2 Astra | 117 | 35.5% (22.4–49.1) | 49.9% | 21 | 3 | $17.11 |
| GPT-6.2 Sol | 67 | 20.3% (10.3–30.9) | 39.5% | 14 | 1 | $6.24 |
| Claude Fable 5.2 | 59 | 17.9% (7.9–29.4) | 32.9% | 12 | 2 | $7.04 |
| Gemini 4 Neon | 51 | 15.5% (6.7–25.5) | 33.5% | 11 | 1 | $3.85 |
| Claude Opus 5.5 | 30 | 9.1% (2.7–17.3) | 20.6% | 9 | 1 | $3.51 |
| Gemini 4 Carbon | 16 | 4.8% (0.0–12.4) | 18.3% | 3 | 1 | $3.94 |

두 Astra 버전의 success rate 차이 9.7%p는 Holm 보정 뒤 유의하지 않다(p = 0.200). Step completion의 차이 11.6%p는 유의하다(95% CI 4.4~19.2, p = 0.003). 구간이 넓은 것은 task마다 난도가 크게 다르기 때문이다. 33개 중 9개는 70회 동안 한 번도 풀리지 않았고, 공 세 개를 통에 넣는 task는 49회 성공했다. [Table 2](https://arxiv.org/pdf/2612.40532v1#page=12) · [§4.1](https://arxiv.org/pdf/2612.40532v1#page=11) · [§4.2](https://arxiv.org/pdf/2612.40532v1#page=13)

저자들은 pass@k와 pass^k도 보고한다. pass@k는 k번 중 한 번 이상 성공할 확률이고, pass^k는 k번 모두 성공할 확률이다. Astra 6.3이 10번 시도할 때 두 값은 66.7%와 15.2%로, task 수로는 22개와 5개다. 그 5개 중 하나는 빨간 공이 없는 task이며, 모든 모델이 10번 모두 포기해서 통과했다. 어느 지표를 쓰느냐에 따라 모델 순서도 바뀐다. Sol 6.2는 pass@3에서 33.1% 대 26.4%로 Fable 5.2를 앞서지만, pass^3에서는 8.2% 대 10.1%로 뒤진다. [Fig. 5](https://arxiv.org/pdf/2612.40532v1#page=12) · [§4.2](https://arxiv.org/pdf/2612.40532v1#page=13)

### Trial이 멈추는 자리

{% assign stops = page.figures[3] %}{% include paper-figure.html figure=stops lang="ko" %}

Rubric을 보면 실패한 trial이 어디까지 갔는지 알 수 있다. 빨간 공이 없는 task를 빼면 full harness trial 2,240회 가운데 965회가 step을 하나도 완료하지 못했다(43.1%, 필자의 계산). 이 비율은 Astra 6.3의 20%에서 Carbon의 63%까지 벌어진다. 첫 step을 넘긴 뒤 실패한 838회 중 358회는 삽입이나 쥐고 있는 도구를 쓰는 step에서, 222회는 내려놓는 step에서 처음 막혔다. 자물쇠 task에서는 70회 중 50회가 열쇠를 상자에서 꺼냈지만 열쇠를 구멍에 끝까지 넣은 trial은 없다. [§4.3](https://arxiv.org/pdf/2612.40532v1#page=13)

Step의 종류를 여러 task에 걸쳐 비교하기 위해 저자들은 step마다 tag를 붙이고 Rasch model을 맞췄다. Rasch model은 성공 확률이 모델의 능력에서 step의 난도를 뺀 값으로 정해지는 logistic model이다. 선행 step이 끝났고 남은 시간이 충분한 step만 센다. 충분한 시간의 기준은 그 step을 성공한 경우에 걸린 시간의 중앙값이다. 일곱 모델의 평균으로 보면 추정 step 성공률은 집기 58.3%, 삽입 18.2%, 양손 협응 16.9%, 변형되는 물체 11.9%다. 삽입은 Opus 5.5의 7.6%에서 Astra 6.3의 39.4%까지 차이가 난다. 다만 이 추정값의 구간은 넓다. 프로젝트 leaderboard의 data table을 보면 Astra 6.3의 삽입 구간은 8%에서 72%다. [§3.6](https://arxiv.org/pdf/2612.40532v1#page=11) · [Fig. 7](https://arxiv.org/pdf/2612.40532v1#page=13) · [Leaderboard](https://worldengine.ai/wedex/)

저자들은 이런 step에는 접촉 중에 조금씩 고치는 동작이 필요한데, 모델은 응답 시간의 중앙값이 7.8~142초인 decision 단위로 끊어서 행동한다는 점을 원인으로 추정한다. 이것은 가설이다. 다른 조건을 그대로 두고 decision 빈도만 바꾼 조건은 벤치마크에 없다. 삽입과 도구 사용 step은 어느 ablation에서도 3.9%p 넘게 변하지 않았다. 제거한 기능들이 이 step들에는 어느 쪽으로도 크게 기여하지 않는다는 뜻이다. [§7.1](https://arxiv.org/pdf/2612.40532v1#page=21) · [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15)

### Depth를 뺐을 때 실제로 빠진 것은 무엇인가

Ablation은 기능 한 묶음을 tool, tool 설명, prompt, observation에서 모두 지우고 그 자리에 아무것도 넣지 않는다. 지운 기능에 대한 언급이 남아 있지 않은지는 자동 검사로 확인한다. 19개 core task, 일곱 모델, 40분 제한은 그대로이고, 조건마다 같은 task의 full harness 결과와 짝지어 비교한다. [§3.5](https://arxiv.org/pdf/2612.40532v1#page=10) · [§4.4](https://arxiv.org/pdf/2612.40532v1#page=14)

{% assign ablations = page.figures[4] %}{% include paper-figure.html figure=ablations lang="ko" %}

| 실물 로봇 · 19개 core task · 일곱 모델 | 성공 | Success rate 변화 (95% CI, Holm 보정 p) |
| --- | ---: | --- |
| Full harness | 1,330회 중 384회 (28.9%) | 기준 |
| Posture library 제거 | 665회 중 147회 (22.1%) | −6.8%p (−12.9~−1.9, p = 0.010) |
| Depth perception 제거 | 665회 중 207회 (31.1%) | +2.3%p (−2.7~+6.8, p = 0.314) |
| Depth와 calibration 제거 | 665회 중 120회 (18.0%) | −10.8%p (−16.6~−5.6, p = 0.001) |
| Calibration만의 효과, 넷째 행과 셋째 행의 차이 | 665회 대 665회 | −13.1%p (−19.4~−7.2, p = 0.001) |

Depth 행을 depth가 쓸모없다는 뜻으로 읽을 수는 없다. Depth를 빼면 harness가 동작마다 계산하던 height map과 clearance report도 함께 사라진다. Decision당 실행 시간은 18~31% 줄었고 observation을 만드는 시간은 절반이 됐지만, 모델의 응답 시간은 거의 그대로였다. 그래서 모든 모델이 같은 40분 안에 decision을 더 많이 했다. GPT 모델 셋은 25~28% 더 많이 했고, Astra 6.3은 trial당 64.7번에서 80.6번으로 늘었다. 3D 점을 얻는 방법도 남아 있었다. Calibration된 두 시점에서 같은 점을 찍거나 pixel ray를 평면에 쏘면 되는데, decision 68의 두 `locate`가 바로 이 방법이었다. 따라서 +2.3%p는 정보가 줄어든 효과와 decision이 늘어난 효과가 합쳐진 값이다. 저자들도 decision 증가를 가능한 설명으로만 제시한다. [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15) · [§7.1](https://arxiv.org/pdf/2612.40532v1#page=21)

Calibration 비교는 더 깔끔하다. 두 조건 모두 depth가 꺼져 있어 height map도 clearance report도 계산하지 않는다. 달라지는 것은 카메라와 로봇 사이의 calibration에서 나오는 모든 것이다. 모든 형태의 `locate`, 찍어 둔 점을 목표로 쓰는 기능, 손목 영상의 표시가 사라진다. Success rate는 13.1%p 떨어졌고, 일곱 모델 모두 6.3~15.8%p씩 낮아졌다. Pixel을 로봇 좌표로 바꿀 방법이 없어지자 GPT 모델 셋은 이전 영상을 약 두 배 자주 다시 봤다. Astra 6.3의 `recall`은 decision 100번당 19회에서 43회로 늘었다. 다만 논문은 이 마지막 조건의 decision 수를 보고하지 않아, 두 행의 진행 속도가 같았는지는 알 수 없다. [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15) · [§3.5](https://arxiv.org/pdf/2612.40532v1#page=10)

Posture library는 이름이 붙은 손 모양 17개이고, 모델은 parameter를 많아야 하나 주어 고른다. 이것을 빼면 success rate가 평균 6.8%p 떨어졌고, 작은 물체를 다루는 step의 추정 성공률은 26.2%p 떨어졌다. Astra 6.3만 반대로 움직여 190회 중 117회(61.6%)에서 95회 중 68회(71.6%)가 됐다. 나머지 여섯 모델과의 차이는 19.6%p다(95% CI +7.2~+31.7, Holm 보정 p = 0.016). Astra 6.3은 full harness에서도 손가락 관절 각도를 trial당 4.8번 직접 지정했고, 다른 모델은 0.3~1.2번이었다. [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15) · [Table 5](https://arxiv.org/pdf/2612.40532v1#page=39)

Simulation 연구도 calibration에 대해 같은 방향을 가리킨다. [HexaShell의 RoboDojo ablation에서 geometry helper를 뺀 코드 작성 agent는 camera calibration이 있으면 264개, 없으면 169개 episode를 풀었다](/paper/p/2610.23479/). 그 agent는 ray casting을 직접 코드로 다시 만들었다. WEDex는 모델이 쓴 코드를 실행하지 않으므로 calibration이 사라지면 대신할 수단이 없다. 두 결과를 나란히 놓은 것은 필자의 해석이다. [§7.1](https://arxiv.org/pdf/2612.40532v1#page=21)

### 완료 선언, 포기, 시간 초과

| 모델 · 32개 task의 full harness trial 320회 | 완료 선언, 판정 성공 | 완료 선언, 판정 실패 | 포기 | 시간 초과 | 틀린 완료 선언 |
| --- | ---: | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | 132 | 7 | 52 | 127 | 139회 중 7회 (5.0%) |
| GPT-6.2 Astra | 104 | 10 | 75 | 131 | 114회 중 10회 (8.8%) |
| GPT-6.2 Sol | 53 | 17 | 117 | 133 | 70회 중 17회 (24.3%) |
| Claude Fable 5.2 | 47 | 15 | 197 | 61 | 62회 중 15회 (24.2%) |
| Gemini 4 Neon | 36 | 1 | 4 | 277 | 37회 중 1회 (2.7%) |
| Claude Opus 5.5 | 19 | 14 | 280 | 7 | 33회 중 14회 (42.4%) |
| Gemini 4 Carbon | 4 | 0 | 2 | 311 | 4회 중 0회 |

Safety stop으로 끝난 일곱 번은 표에서 뺐다. Astra 6.3과 Neon이 두 번씩, Carbon이 세 번이다. [Fig. 9](https://arxiv.org/pdf/2612.40532v1#page=16)

모델이 완료를 선언한 trial은 459회였고 판정자는 그중 64회를 실패로 판정했다. Opus 5.5는 33번 중 14번, Neon은 37번 중 1번 틀렸다. Trial을 끝내는 방식도 그만큼 다르다. Opus 5.5는 320회 중 280회를 포기했고, Neon과 Carbon은 277회와 311회에서 시간을 다 썼다. 포기 때문에 성공을 놓친 경우는 드물었다. 포기한 727회 가운데 task를 이미 끝낸 trial은 둘이다. 반대 방향의 오류도 있었다. 24회는 task를 끝내고도 완료를 선언하지 않았고, 그중 22회는 시간 제한에 걸렸다. 그 하나에서 Fable 5.2는 6481을 64488로 잘못 입력한 뒤 64까지 지우고 나머지를 다시 입력했는데, 그러는 사이 시간이 끝났다. [§4.5](https://arxiv.org/pdf/2612.40532v1#page=16) · [Fig. 13](https://arxiv.org/pdf/2612.40532v1#page=20)

공개 repository의 system prompt template은 영상에서 결과를 확인한 뒤에만 `done`을 호출하라고 지시하고, 틀린 완료 선언은 실패로 처리된다고 알려 준다. 저자들이 가장 가까운 동시기 평가로 꼽은 것은 [Wuji Hand task 세 개를 모델당 5회씩 수행했고 고정형 gripper 양팔에서는 완료 선언의 41%가 틀렸던 CurrentDojo](/paper/p/2612.19531/)다. WEDex는 같은 질문에 모델당 320회를 썼고, 답은 모델에 따라 달랐다. Neon은 완료 선언의 2.7%가 틀렸고 Opus 5.5는 42.4%가 틀렸다. [고정 commit의 prompt template](https://github.com/worldEngineDev/WEDex-Harness/blob/e3291b7e418788849176f5ae981e43bd624fcba2/prompts/system.v4.md) · [§2](https://arxiv.org/pdf/2612.40532v1#page=4)

### 생각과 동작이 같은 40분을 나눠 쓴다

{% assign reasoning = page.figures[5] %}{% include paper-figure.html figure=reasoning lang="ko" %}

Reasoning setting을 높이면 모델은 같은 40분에서 생각하는 시간을 더 가져간다. 세 모델이 19개 core task를 나머지 setting으로 다시 수행했고, task와 setting마다 다섯 번씩이다. GPT-6.2 Astra는 응답이 짧게 유지되어 중앙값이 low에서 7.9초, max에서 13.3초였다. Success rate는 low에서 30.5%였고 그보다 높은 네 setting에서는 36.8~52.6%였다. Fable 5.2는 low의 9.5%에서 high의 25.3%로 올랐다가 max에서 다시 9.5%로 내려갔다. 응답 시간의 중앙값은 22.6초에서 121.4초로 늘었고 trial당 decision은 35.0번에서 8.7번으로 줄었다. Neon은 setting을 올릴 때마다 낮아져 low의 27.4%에서 xhigh의 8.4%가 됐고, xhigh에서는 95회 중 83회가 시간 초과였다. [§4.7](https://arxiv.org/pdf/2612.40532v1#page=17) · [Table 7](https://arxiv.org/pdf/2612.40532v1#page=40)

제한 시간 자체도 점수를 좌우한다. 30분까지의 성공만 세면 Astra 6.3은 45.2%가 아니라 28.8%, Neon은 15.5%가 아니라 6.1%가 된다. Full harness에서 응답을 기다리는 시간은 Astra 6.3이 trial의 28.4%, Carbon이 70.5%였다. 더 짧은 시험에서도 같은 의존성이 보인다. [PhAIL은 탁상 장면 100개를 4분과 8분에서 채점했고, GPT-6.2 Astra와 Fable 5.2의 차이는 20%p에서 8%p로 줄었다](/paper/p/2612.16633/). [§4.6](https://arxiv.org/pdf/2612.40532v1#page=16) · [§7.1](https://arxiv.org/pdf/2612.40532v1#page=21)

## 추가 분석

WEDex는 모든 동작을 스스로 정해야 할 때 범용 모델이 열 손가락으로 어디까지 갈 수 있는지를 묻는다. 다른 평가에 가져갈 만한 설계는 두 가지다. 기능을 tool, prompt, observation에서 함께 지우면 모델이 쓸 수 없는 것을 제안받는 일이 없다. Step 성공률을 선행 step이 끝났고 시간이 남은 경우에서만 추정하면, 그 step에 도달하지 못한 trial이 불리하게 세어지지 않는다. [§3.5](https://arxiv.org/pdf/2612.40532v1#page=10) · [§3.6](https://arxiv.org/pdf/2612.40532v1#page=11)

Harness는 MIT license로 공개되어 있고 simulation keyboard demo와 task card가 함께 있다. README에는 preset posture가 18개로 적혀 있어 논문의 17개보다 하나 많다. [고정 commit의 repository](https://github.com/worldEngineDev/WEDex-Harness/tree/e3291b7e418788849176f5ae981e43bd624fcba2)

**한계(저자).** 모든 결과가 로봇 한 종과 손 한 종에서 나왔다. 모델과 task마다 10번, ablation과 reasoning setting에서는 다섯 번뿐이어서 task 하나에서의 차이로는 결론을 내리기 어렵다. Ablation은 19개 core task에만 해당한다. Prompt, tool 구성, context 정책이 달라지면 success rate와 모델 순서가 바뀔 수 있다. [§7.2](https://arxiv.org/pdf/2612.40532v1#page=22)

**한계(필자의 판단).** Depth ablation은 모델이 아는 정보와 40분 안에 들어가는 decision 수를 한꺼번에 바꾼다. Depth와 calibration을 모두 뺀 조건의 decision 수는 논문에 없다. 판정자가 어느 모델인지 알고 있었는지, 한 trial을 두 사람 이상이 채점했는지, 모델과 조건을 어떤 순서로 돌렸는지도 나오지 않는다. [§4.4](https://arxiv.org/pdf/2612.40532v1#page=15) · [Appendix C](https://arxiv.org/pdf/2612.40532v1#page=35)

**확인 제안.** 저자들은 모든 요청과 응답, tool call을 기록했다. Full harness 조건과 depth 제거 조건을 같은 decision 수에서 다시 채점해 40분 결과와 나란히 놓는다. 예를 들어 처음 60번의 decision 안에 도달한 성공만 센다. 같은 decision 수에서 depth 제거 조건이 뒤처지면 늘어난 decision이 정보 손실을 가리고 있었던 것이고, 차이가 없으면 depth report가 이 모델들에 도움이 되지 않았다는 뜻이다.

### 관련 논문

- [Robo-Pi가 depth와 calibration을 남기고 spatial helper만 뺐을 때 RoboDojo에서 일어난 일](/paper/p/2612.38661/)
