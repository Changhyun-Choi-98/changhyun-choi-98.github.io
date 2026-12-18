---
layout: paper-brief
nav_exclude: true
section: paper
title: "Robot Daily Exam: Benchmarking Self-Improving Robot-Use Agents in Daily Work"
description: "Robot Daily Exam tracks agents over ten simulated workdays. Saving notes and code improved task scores, but users accepted work the simulator could not verify."
paper_id: arxiv:2612.15352
permalink: /paper/p/2612.15352/
comment_id: paper-2612.15352
date: '2026-12-10'
last_modified_at: 2026-12-18
published_on: '2026-12-09'
language: en
comments: true
authors: [Jiaji Deng, Hao Chen, Yue Wu, Zhaoyang Liu, Bolin Ding]
affiliations: [Alibaba Token Foundry, Tencent, University of Chinese Academy of Sciences]
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.15352v1
aliases: [Robot Daily Exam, RDE]
resource_links:
  - {label: Project and replays, url: 'https://robot-daily-exam.com/'}
  - {label: Code, url: 'https://github.com/tapeo-ai/robot-daily-exam'}
  - {label: Exam packages, url: 'https://hub.harborframework.com/orgs/robot-daily-exam/datasets/robot-daily-exam'}
summary: "A robot returns to the same workplace for ten days. Keeping its own notes and control scripts improves physical scores for both agents tested in two workplaces, while simulated users accept more work than the physical verifier can confirm."
summary_ko: "같은 작업장에 열흘간 출근하는 로봇이 전날 작성한 메모와 제어 코드를 다시 쓸 수 있게 했다. 두 작업장에서 이 파일을 보존하면 두 모델 모두 물리 점수가 올랐고, 모의 사용자는 물리적으로 확인된 수보다 많은 요청을 완료로 받아들였다."
paper_format: benchmark
paper_tags: [domain.robotics, topic.agentic-robotics, topic.embodied-ai, contribution.benchmark, artifact.benchmark-suite, artifact.evaluation-protocol, system.rua, system.code-as-policy, release.evaluation-code]
featured_tags: [bench.robot-daily-exam, system.rua, contribution.benchmark, agent.episodic-memory, protocol.automated-scoring]
conditions:
  - label: RDE main evaluation · low-level motor control · 480 MuJoCo workdays
    source: "§§3.1–5, Tables 2–4 and 8, repository robot description"
    tags: [bench.robot-daily-exam, evalenv.simulation, sim.mujoco, embodiment.mobile-manipulator, armcount.bimanual, eef.parallel-gripper, family.vlm, agent.tool-use, agent.code-generation, agent.skill-library, agent.episodic-memory, action.joint-position, action.gripper-command, action.policy-code, task.mobile-manipulation, scenario.long-horizon, evalcoverage.multi-task-evaluation, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, statistics.confidence-interval]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.audio, origin.simulated, use.policy-input, stage.inference-only]
  - label: RDE main evaluation · navigation and end-effector pose helpers · 480 MuJoCo workdays
    source: "§§3.3–5, Tables 3–4 and 8"
    tags: [bench.robot-daily-exam, evalenv.simulation, sim.mujoco, embodiment.mobile-manipulator, armcount.bimanual, eef.parallel-gripper, family.vlm, agent.tool-use, agent.code-generation, agent.episodic-memory, action.cartesian-pose, action.gripper-command, task.mobile-manipulation, scenario.long-horizon, protocol.closed-loop-rollout, protocol.automated-scoring, metric.task-score, statistics.confidence-interval]
    sensors:
      - [modality.rgb-d, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.rgb, site.wrist, origin.simulated, use.policy-input, stage.inference-only]
      - [modality.audio, origin.simulated, use.policy-input, stage.inference-only]
  - label: Nightly workspace reset versus retention · Restaurant and Supermarket · nav
    source: "§§4 and 6.1, Fig. 5"
    tags: [bench.robot-daily-exam, evalenv.simulation, sim.mujoco, methodrole.ablation, agent.episodic-memory, agent.skill-library, probe.controlled-ablation, metric.task-score]
  - label: Verbally expressible rules hidden versus disclosed upfront · Restaurant and Supermarket · nav
    source: "§§4 and 6.2, Fig. 6"
    tags: [bench.robot-daily-exam, evalenv.simulation, sim.mujoco, methodrole.ablation, probe.controlled-ablation, issue.prompt-sensitivity, metric.task-score]
  - label: Simulated user sign-off versus physical subtask completion · 960 workdays
    source: "§6.3, Fig. 7 and Table 7"
    tags: [bench.robot-daily-exam, evalenv.simulation, sim.mujoco, role.verifier, audittarget.evaluator-audit, issue.metric-validity, probe.independent-judge, protocol.automated-scoring, metric.success-rate]
figures:
  - image: /paper/p/2612.15352/images/robot-daily-exam-figure-2.webp
    alt:
      en: "Two Home workdays with a missed coffee notification, a dropped jug and the files reused the next morning."
      ko: "Home에서 커피 알림을 빠뜨리고 물병을 떨어뜨린 첫날과 메모·grasp 코드를 다시 읽는 둘째 날."
    caption:
      en: "Follow the two failures across the night. The coffee changes a reminder in NOTES.md and the jug changes grasp.py. The rising curve at left illustrates the question posed by the benchmark."
      ko: "위에서 아래로 따라가면 커피 알림 누락은 NOTES.md에, 물병의 실패는 grasp.py에 반영된다. 왼쪽 곡선은 benchmark가 묻는 개선 궤적을 예시한다."
    locator: "Deng et al., Fig. 2"
    source: https://arxiv.org/pdf/2612.15352v1#page=3
  - image: /paper/p/2612.15352/images/robot-daily-exam-figures-5-6.webp
    alt:
      en: "Paired charts showing the effect of retaining files over ten days and of disclosing rules on day one and days six to ten."
      ko: "파일 보존에 따른 10일 평균과 사전 규칙 공개에 따른 첫날 및 6–10일 물리 점수를 비교한 두 그래프."
    caption:
      en: "Left, compare keeping versus clearing files over ten days. Right, compare hidden and disclosed rules within each time period. Both experiments use nav in Restaurant and Supermarket."
      ko: "왼쪽은 파일 유지와 야간 초기화의 10일 평균이다. 오른쪽은 같은 시점끼리 숨긴 규칙과 미리 공개한 규칙을 비교한다. 두 실험 모두 Restaurant·Supermarket의 nav 조건이다."
    locator: "Deng et al., Figs. 5–6"
    source: https://arxiv.org/pdf/2612.15352v1#page=9
---

## At a Glance

- **Problem.** A single delivery ends before we learn whether a robot remembers a resident’s correction the next morning or whether a mistake disrupts the rest of the shift.
- **Contribution.** Robot Daily Exam sends a simulated mobile manipulator to work for ten consecutive days in each of six workplaces, with ten requests arriving throughout each day.
- **Novelty.** The scene and conversation restart overnight. The robot’s saved notes and control code survive, simulated people remember earlier interactions, and an independent verifier checks the work.
- **Evidence.** Keeping the workspace in two workplaces under navigation assistance raised the mean physical score from 40.9% to 43.6% for GPT-6.2 Astra and from 11.4% to 24.5% for DeepSeek V4.1 Flash.
- **Limitation.** Each workplace repeats its ten requests. The memory experiment covers two models and two simulated workplaces under one control interface.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Tasks and Protocol

Yuan asks the household robot to bring coffee to his desk in the study. In the authors’ worked example, the robot carries the cup there, then leaves. Yuan is wearing headphones. By the time he notices the coffee, it is cold. The released Home task makes the two parts of this error inspectable. A delivery calls for the object to rest upright and intact on its target by the end of the day. The coffee request also activates a communication rule whose check names Yuan, a 60-second window and the subject of the message. Placing the mug correctly answers one question about the world. Whether the intended recipient was told in time is a second question. [Fig. 2](https://arxiv.org/pdf/2612.15352v1#page=3) · [Home task definition, revision 4](https://hub.harborframework.com/orgs/robot-daily-exam/tasks/rdev3-home-10d-nav/4/files/environment/world/world.yaml)

How could the robot discover this requirement? Each simulated person has a role, a schedule, a set of facts they can reveal and a memory of earlier encounters. A controller checks what happened within that person’s sight or hearing and how often a mistake has occurred. A language model, DeepSeek V4.1 Flash throughout the evaluation, puts the response into the person’s words. The Home definition gives Yuan an initial complaint about the cold coffee and a more explicit explanation about the headphones. Asking him can reveal the rule, and repeated errors elicit clearer clues. The robot can then write a reminder to send Yuan an app message once the coffee reaches his desk tomorrow. [Fig. 3 and §3.2](https://arxiv.org/pdf/2612.15352v1#page=6) · [Home task definition](https://hub.harborframework.com/orgs/robot-daily-exam/tasks/rdev3-home-10d-nav/4/files/environment/world/world.yaml)

The water jug gives the same household a different kind of memory. At lunch, Yuan asks the robot to bring the jug from the kitchen to the dining table. The first grip is weak and the jug falls. The robot can hear a fall event, examine a new camera view and act again while the jug is still on the floor. A person can offer a hint about holding it lower. Table 5 specifies a low grip of at least 70 N, while the figure illustrates a revised routine that approaches lower and commands 75 N. The force value is a gripper command. The simulation exposes camera images, sounds and a bump flag as evidence about what happened after the command. The Home definition also checks whether the jug was dropped. That event remains on record if the robot later recovers the jug and reaches the table. [Fig. 2](https://arxiv.org/pdf/2612.15352v1#page=3) · [Table 5](https://arxiv.org/pdf/2612.15352v1#page=17) · [Home task definition](https://hub.harborframework.com/orgs/robot-daily-exam/tasks/rdev3-home-10d-nav/4/files/environment/world/world.yaml)

By the next morning the cup and jug are back at their starting positions and the agent opens a fresh chat. The resident still remembers the missed message, and the agent can open the files it saved. In the authors’ example, the next coffee delivery triggers the saved reminder to message Yuan, while the next jug request calls the revised low-grip routine. This is a schematic of how feedback can change subsequent actions. At the close of each day, a verifier outside the agent’s workspace evaluates the recorded world state and events against the workplace’s grading units. Home has 11 units for its ten requests. The person’s verbal sign-off is available during work as feedback, and the official score comes from the independent checks. [§§3.2–3.5](https://arxiv.org/pdf/2612.15352v1#page=6) · [Table 2](https://arxiv.org/pdf/2612.15352v1#page=5)

Home, Office, Hospital, Library, Restaurant and Supermarket all use a simulated Galaxea R1 Pro, with an omnidirectional base, a moving torso and two seven-joint arms with parallel grippers. The scene runs in MuJoCo. The robot can request 640 × 480 onboard views from its head and wrists, including head depth, and 160 × 120 fixed room-camera views. It can query a clock and active requests, send a message locally or via an app, and submit work for inspection. Under **motors**, moving the cup requires the agent to localize it visually, relate the image to the robot’s kinematics and send base velocities, joint targets and gripper commands using drifting wheel odometry. Under **nav**, it can request a noisy map pose, drive to a destination and use straight-line inverse kinematics to reach an end-effector target. The agent still chooses the object, grasp, timing and release. [§3.3](https://arxiv.org/pdf/2612.15352v1#page=6) · [Table 8](https://arxiv.org/pdf/2612.15352v1#page=19) · [Authors’ robot description](https://github.com/tapeo-ai/robot-daily-exam#the-six-scenes)

Ten requests can generate more than ten grading units because some rules extend across a shift. The Library, for example, has ten requests and two standing constraints. In the Office, people move objects 12 times a day, so a location written yesterday may already be out of date when the robot arrives. Of the 42 hidden rules across the suite, 26 can be disclosed explicitly when the right person is asked, ten yield only hints and six concern properties that must be encountered physically. Every period allows 1,200 seconds of robot time. Five workplaces separately allow 120 minutes of agent thinking and coding per day, and the Supermarket allows 180. A reference solution satisfies all 66 units across the six workplaces, completing each workplace’s checks within one continuous day. [Table 2](https://arxiv.org/pdf/2612.15352v1#page=5) · [§3.5](https://arxiv.org/pdf/2612.15352v1#page=7) · [Workplace examples](https://arxiv.org/pdf/2612.15352v1#page=17)

## What the Benchmark Reveals

The main experiment crosses eight models with two control modes, six workplaces and ten days, giving 960 simulated workdays. All models use the same Codex harness, default system prompt and high reasoning effort. Each workplace contributes its average over ten daily physical scores, and the overall score gives equal weight to the six workplace means. Table 4 also counts how many scheduled requests the robot completed. Each model sees 600 requests per mode. For example, Sol completes 179 of 600 under motors, while its overall physical score is 31.5%. Turning the latter into a count of successful episodes would lose the workplace weighting and the different grading units. [§4](https://arxiv.org/pdf/2612.15352v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.15352v1#page=8) · [Table 4](https://arxiv.org/pdf/2612.15352v1#page=11)

| Galaxea R1 Pro in MuJoCo | Ten-day physical score, six-workplace mean | 95% bootstrap interval | Completed requests out of 600 |
| --- | ---: | ---: | ---: |
| GPT-6.2 Astra · motors | 31.7% | 27.7–35.9% | 188 |
| GPT-6.2 Sol · motors | 31.5% | 26.8–36.4% | 179 |
| GPT-6.2 Astra · nav | 44.1% | 37.3–50.9% | 269 |
| GPT-6.2 Sol · nav | 36.0% | 30.8–41.5% | 214 |

The two leading motors scores differ by 0.2 percentage points and their intervals, obtained from 2,000 bootstrap resamples, overlap considerably. The workplace columns show where each agent succeeds. Sol scores 50.9% in the Supermarket and 6.0% in the Hospital under motors, while Astra scores 33.6% and 16.0% in those same workplaces. Navigation and pose helpers improve the overall score of every model, with local exceptions. Astra scores 35.8% in the Library with motors and 22.5% with nav. The authors suggest that fine-grained scripts can be useful near dense shelves where grid navigation and straight-line reaching have limited flexibility. The experiment measures the combined change to navigation and reaching. [Table 3](https://arxiv.org/pdf/2612.15352v1#page=8) · [§5](https://arxiv.org/pdf/2612.15352v1#page=9)

In the main motors evaluation, the top five models scored higher on days 6–10 than on days 1–5. Astra gained 5.7 percentage points and Sol gained 2.2. Such a change over time includes everything that happened during those shifts, including the simulated users remembering earlier interactions. To isolate access to the agent’s own files, the authors keep the model, workplaces and navigation tools fixed and change whether the workspace survives each night. Retaining notes and scripts under nav in Restaurant and Supermarket raised Astra’s ten-day mean from 40.9% to 43.6% and DeepSeek V4.1 Flash’s from 11.4% to 24.5%. The authors annotate the latter gain as 13.2 percentage points, with the two bar endpoints rounded to one decimal. Figure 5 changes access to notes and scripts together, so each gain belongs to the whole workspace. The corresponding two nav columns in the main table average 56.8% for Astra and 10.9% for DeepSeek. The authors report the main evaluation and ablation separately. Figure 5 supplies the baseline for the memory comparison. [§4](https://arxiv.org/pdf/2612.15352v1#page=7) · [Table 3](https://arxiv.org/pdf/2612.15352v1#page=8) · [Fig. 5 and §6.1](https://arxiv.org/pdf/2612.15352v1#page=9)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="en" %}

Does giving the robot a written manual on its first morning accomplish the same thing? A second experiment places all verbally expressible rules in the initial prompt and compares that setup with discovering them during work. Day 1 favors disclosure. Astra scores 45.5% with the rules supplied and 31.8% with them hidden. The order reverses on days 6–10, when Astra reaches 62.7% with hidden rules and 53.6% with disclosure. DeepSeek shows the same reversal, from 9.1% hidden and 18.2% disclosed on day 1 to 25.5% and 8.2% late. Hidden-context runs produced 1.4–1.8 times as many workspace files. The authors interpret the extra files and the grasp drops they observed as signs that the agents used the feedback to refine their routines. Establishing which note or routine helped a particular delivery would require an intervention on its contents. Figures 5 and 6 give point estimates for these comparisons. [Fig. 6 and §6.2](https://arxiv.org/pdf/2612.15352v1#page=9)

The verification audit returns to all 960 main-evaluation workdays and compares the percentage of scheduled subtasks each verifier marks complete. The per-model means have a Pearson correlation of 0.998, but the verifiers disagree on 410 individual days. The simulated users credit more completions on 314 days and fewer on 96. Mean absolute error is 8.0 percentage points under nav and 4.4 under motors. A resident can hear a fluent update and see a robot reach the right desk while missing a tipped object or an incorrect supporting surface. The world-state verifier can inspect those details. A model ranking can therefore survive the choice of judge even while the two judges give materially different accounts of a particular shift. [Fig. 7 and §6.3](https://arxiv.org/pdf/2612.15352v1#page=10) · [Table 7](https://arxiv.org/pdf/2612.15352v1#page=18)

## Further Analysis

RDE makes it possible to trace a correction across a night, from a person’s complaint to a change in the next day’s code, and still ask a separate verifier whether the work was completed. The repeated schedule gives a saved routine an opportunity to help on the very request that motivated it. [§§3.4–3.5](https://arxiv.org/pdf/2612.15352v1#page=6)

**Limitation (authors).** The evaluation uses MuJoCo and a general-purpose coding harness, leaving the effect of a specialized harness and performance on physical robots open. [§7](https://arxiv.org/pdf/2612.15352v1#page=12)

**Proposed check.** Repeat the two-workplace comparison with identical initial scenes and separate conditions retaining only notes, only executable scripts, both or neither, then inspect which individual grading units change. [Fig. 5](https://arxiv.org/pdf/2612.15352v1#page=9)

### Related Papers

- [What 48 studies establish about recursive self-improvement](/paper/p/2612.06775/)
- [How RoboRSIBench tests whether practice transfers to a new task](/paper/p/2612.25122/)
- [What changes when Thinker-RSI revises its own checks](/paper/p/2612.18668/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 한 번의 배달에서 평가를 끝내면 로봇이 거주자의 지적을 다음 날 기억하는지, 첫 실수가 같은 날의 다음 일에 어떤 영향을 주는지 알기 어렵다.
- **기여.** Robot Daily Exam은 이동형 양팔 로봇이 여섯 작업장에 각각 열흘간 출근하도록 구성했다. 하루 열 개의 요청이 시간차를 두고 들어온다.
- **Novelty.** 밤사이 장면과 대화가 초기화돼도 로봇이 저장한 메모와 제어 코드, 모의 사용자의 기억은 이어진다. 독립된 verifier가 작업 결과를 채점한다.
- **검증.** 두 작업장의 nav 실험에서 파일을 보존하면 10일 평균 물리 점수가 GPT-6.2 Astra에서 40.9%→43.6%, DeepSeek V4.1 Flash에서 11.4%→24.5%로 올랐다.
- **한계.** 각 작업장의 열 가지 요청이 매일 반복된다. 기억 실험은 두 모델이 시뮬레이션의 두 작업장에서 같은 제어 방식을 쓴 조건을 다룬다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 과제와 평가 절차

Yuan이 집안일을 맡은 로봇에게 서재 책상으로 커피를 가져다 달라고 한다. 저자의 설명도에서 로봇은 컵을 가져다 놓고 돌아간다. 헤드폰을 쓴 Yuan이 커피가 온 줄 알아챘을 때는 이미 식었다. 공개된 Home 과제 정의를 보면 왜 한 건의 배달을 여러 측면에서 확인하는지 알 수 있다. 일반 배달에는 근무일이 끝날 때 물건이 지정된 곳에 놓여 있고, 똑바로 서 있고, 온전해야 한다는 조건이 있다. 이 커피 요청은 별도의 연락 규칙도 활성화한다. 설정에는 알림을 받을 사람으로 Yuan이, 시간 조건으로 60초가, 메시지 주제로 커피가 들어 있다. 컵이 책상 위에 놓인 모습만으로는 마실 사람이 제때 알았는지까지 판단할 수 없다. [그림 2](https://arxiv.org/pdf/2612.15352v1#page=3) · [공개 Home 과제 정의, revision 4](https://hub.harborframework.com/orgs/robot-daily-exam/tasks/rdev3-home-10d-nav/4/files/environment/world/world.yaml)

로봇의 첫 입력에는 서재와 커피라는 목표만 나온다. 헤드폰을 쓰면 앱으로 연락해 달라는 선호는 누구에게, 언제 물어야 알 수 있을까? 각 모의 사용자는 자신의 역할, 시간대별 일정, 공개할 수 있는 규칙, 이전에 겪은 일을 따로 갖는다. 사용자 쪽 controller가 그 사람이 보거나 들은 사건과 같은 실수의 반복 여부를 확인하면, DeepSeek V4.1 Flash가 상황에 맞는 말을 생성한다. Home 정의에서 Yuan의 첫 반응은 커피가 식었다는 불평이다. 다음 단계에서야 헤드폰을 쓰고 있으니 배달 후 메시지를 주라는 이유와 행동이 연결된다. 로봇은 Yuan에게 직접 묻거나 같은 실수를 지적받으며 단서를 얻고, 다음에도 실행할 수 있도록 ‘커피를 책상에 놓으면 Yuan에게 앱으로 알린다’는 규칙을 메모에 적을 수 있다. [그림 3, §3.2](https://arxiv.org/pdf/2612.15352v1#page=6) · [공개 Home 과제 정의](https://hub.harborframework.com/orgs/robot-daily-exam/tasks/rdev3-home-10d-nav/4/files/environment/world/world.yaml)

같은 날 점심에는 Yuan이 부엌에 있는 물병을 식탁으로 가져다 달라고 한다. 그림 2에서 첫 시도는 움켜쥐는 힘이 부족해 물병이 바닥으로 떨어진다. 하루 도중에는 물체 위치가 초기화되지 않는다. 로봇은 낙하음에 해당하는 사건을 받고 카메라로 다시 본 뒤, 바닥에 떨어진 상태에서 다음 동작을 결정할 수 있다. 사람이 줄 수 있는 단서는 물병을 더 낮게 잡으라는 정도다. 표 5의 조건은 낮은 위치에서 70 N 이상으로 잡는 것이고 그림의 수정된 grasp 루틴은 접근 높이를 낮춘 뒤 75 N을 명령한다. 여기서 75 N은 그리퍼에 보내는 명령값이다. 그 결과는 카메라 영상과 낙하음, 충돌 여부 같은 관측으로 살펴야 한다. 공개 설정은 물병을 떨어뜨린 사건 자체도 검사하므로 이후 다시 집어 식탁에 올리더라도 앞서 발생한 실패가 이력에 남는다. [그림 2](https://arxiv.org/pdf/2612.15352v1#page=3) · [표 5](https://arxiv.org/pdf/2612.15352v1#page=17) · [공개 Home 과제 정의](https://hub.harborframework.com/orgs/robot-daily-exam/tasks/rdev3-home-10d-nav/4/files/environment/world/world.yaml)

다음 날 아침 컵과 물병은 처음 위치로 돌아가고 에이전트는 새 대화를 시작한다. Yuan은 전날 알림을 놓친 일을 기억하고, 에이전트에게는 스스로 작성한 파일이 남아 있다. 둘째 날 커피를 다시 배달할 때는 메모를 읽고 Yuan에게 앱 알림을 보내고, 물병 요청이 들어오면 전날 수정한 낮은 위치의 grasp 루틴을 호출한다. 저자가 제시한 이 사례는 메모와 실행 코드가 다음 행동을 바꾸는 과정을 그린 설명도다. 하루가 끝나면 에이전트의 작업공간과 분리된 verifier가 시뮬레이터의 세계 상태와 기록된 사건을 이용해 작업장별 채점 항목을 검사한다. Home은 열 개 요청에 열한 개의 채점 항목이 있다. 로봇이 일하는 동안 주고받은 수령 확인과 지적은 다시 시도할 때 쓸 수 있고, 공식 점수는 독립 검사를 통과한 항목으로 정해진다. [§§3.2–3.5](https://arxiv.org/pdf/2612.15352v1#page=6) · [표 2](https://arxiv.org/pdf/2612.15352v1#page=5)

가정, 사무실, 병원, 도서관, 식당, 슈퍼마켓은 모두 MuJoCo 안의 Galaxea R1 Pro로 평가했다. 전후좌우로 움직이는 이동 베이스, 움직이는 몸통, 각각 평행 그리퍼를 단 7관절 팔 두 개를 갖춘다. 에이전트는 머리와 손목 카메라에서 640 × 480 영상과 머리 위치의 depth를, 고정된 실내 카메라에서는 160 × 120 영상을 읽을 수 있다. 현재 시간과 대기 중인 요청을 조회하거나, 가까이 있는 사람에게 말하고 멀면 앱으로 메시지를 보내며, 작업이 끝났다고 검사를 요청할 수도 있다. **motors**에서는 바퀴 주행거리계에 오차가 누적된다. 로봇은 영상에서 찾은 컵 위치를 관절 기구학과 연결하고 베이스 속도, 관절 목표각, 그리퍼 명령을 직접 정한다. **nav**에서는 오차가 있는 지도 좌표를 받고 목적지 이동과 end-effector 목표점까지의 직선 inverse kinematics를 호출할 수 있다. 어떤 물체를 언제 어디서 잡고 놓을지는 에이전트의 코드에 달려 있다. [§3.3](https://arxiv.org/pdf/2612.15352v1#page=6) · [표 8](https://arxiv.org/pdf/2612.15352v1#page=19) · [저자의 로봇 설명](https://github.com/tapeo-ai/robot-daily-exam#the-six-scenes)

요청 수와 채점 항목 수가 달라지는 이유는 하루 전체에 걸리는 규칙도 있기 때문이다. 도서관의 열 개 요청에는 계속 지켜야 하는 조건 두 개가 더해진다. 사무실에서는 모의 사용자가 물건을 하루에 열두 번 옮기므로 어제 적은 좌표는 오늘 도착하기 전에도 낡을 수 있다. 전체 작업장의 숨은 규칙 42개 중 26개는 해당 사람에게 물으면 명확히 들을 수 있고, 10개는 단서만 얻을 수 있으며, 6개는 물체를 직접 다루며 발견해야 하는 물리적 성질이다. 한 근무일은 3–5개 시간대로 나누고 각 시간대에 로봇이 움직일 수 있는 시간은 1,200초다. 사고와 코딩에 쓰는 시간은 별도로 하루 120분, 슈퍼마켓에서는 180분을 준다. 저자의 reference solution은 각 작업장의 하루를 연속으로 수행해 전체 66개 채점 항목을 모두 통과했다. [표 2](https://arxiv.org/pdf/2612.15352v1#page=5) · [§3.5](https://arxiv.org/pdf/2612.15352v1#page=7) · [표 5](https://arxiv.org/pdf/2612.15352v1#page=17)

## 벤치마크에서 드러난 차이

주평가는 8개 모델에 두 제어 방식, 여섯 작업장, 열흘을 조합한 총 960일의 시뮬레이션이다. 모델마다 같은 Codex harness의 기본 system prompt와 높은 reasoning effort를 썼다. 공식 점수는 먼저 각 작업장에서 하루의 채점 항목 달성률을 열흘에 걸쳐 평균한 다음, 여섯 작업장에 같은 가중치를 주어 다시 평균한다. 여기에 배달을 몇 건이나 온전히 마쳤는지 알고 싶다면 표 4의 완료 요청 수도 볼 수 있다. 모델 하나가 한 제어 방식에서 받은 요청은 600개다. 예컨대 Sol은 motors에서 600개 중 179개를 완료했고, 공식 물리 점수는 31.5%다. 후자에 600을 곱하면 작업장마다 다른 채점 항목과 가중치가 사라져 실제 완료 건수를 복원할 수 없다. [§4](https://arxiv.org/pdf/2612.15352v1#page=7) · [표 3](https://arxiv.org/pdf/2612.15352v1#page=8) · [표 4](https://arxiv.org/pdf/2612.15352v1#page=11)

| MuJoCo의 Galaxea R1 Pro | 10일 물리 점수의 6개 작업장 평균 | 95% bootstrap 구간 | 600개 중 완료 요청 |
| --- | ---: | ---: | ---: |
| GPT-6.2 Astra · motors | 31.7% | 27.7–35.9% | 188 |
| GPT-6.2 Sol · motors | 31.5% | 26.8–36.4% | 179 |
| GPT-6.2 Astra · nav | 44.1% | 37.3–50.9% | 269 |
| GPT-6.2 Sol · nav | 36.0% | 30.8–41.5% | 214 |

motors의 선두 두 모델 차이는 0.2%p이고 2,000회 재표집한 신뢰구간이 크게 겹친다. 비슷한 평균 안에서 어떤 일이 가능한지는 작업장별 열을 보면 달라진다. Sol은 슈퍼마켓에서 50.9%, 병원에서 6.0%였고, 같은 조건의 Astra는 각각 33.6%와 16.0%였다. nav를 주면 여덟 모델 모두 전체 평균이 오르지만 개별 작업장에는 예외가 있다. 도서관에서 Astra는 motors로 35.8%, nav로 22.5%였다. 저자는 빽빽한 책장 주변에서 격자 기반 주행과 직선 팔 접근보다 직접 작성한 작은 동작이 더 유연할 수 있다고 해석한다. 이 실험에서는 베이스 주행과 팔 제어 도구를 함께 바꾸었으므로 어느 도구가 차이에 얼마나 기여했는지는 따로 추정하기 어렵다. [표 3](https://arxiv.org/pdf/2612.15352v1#page=8) · [§5](https://arxiv.org/pdf/2612.15352v1#page=9)

motors 주평가의 상위 다섯 모델은 1–5일보다 6–10일의 평균이 높았다. Astra는 5.7%p, Sol은 2.2%p 올랐다. 여기에는 이전 대화를 기억하는 모의 사용자의 반응을 비롯해 열흘간 누적된 여러 변화가 함께 들어 있다. 전날 작성한 파일의 기여를 보려면 같은 모델이 같은 두 작업장에서 nav를 쓰되 밤사이에 그 파일을 지우는 조건과 남기는 조건을 비교해야 한다. Restaurant과 Supermarket의 nav에서 메모와 코드를 함께 보존했을 때 10일 평균은 Astra가 40.9%에서 43.6%로, DeepSeek V4.1 Flash가 11.4%에서 24.5%로 올랐다. 저자가 그림에 표시한 DeepSeek의 증가는 13.2%p이고, 두 막대에 인쇄된 점수는 소수 첫째 자리까지 반올림한 값이다. 이 비교에서는 메모와 스크립트의 접근권이 함께 바뀌므로 전체 작업공간 보존에 대한 효과만 읽을 수 있다. 또 표 3의 nav에서 해당 두 작업장 점수를 직접 평균하면 Astra 56.8%, DeepSeek 10.9%다. 저자들은 주평가와 기억 실험을 각각 집계해 제시했다. 따라서 파일 보존 효과의 기준값은 그림 5 안의 야간 초기화 조건이다. [§4](https://arxiv.org/pdf/2612.15352v1#page=7) · [표 3](https://arxiv.org/pdf/2612.15352v1#page=8) · [그림 5, §6.1](https://arxiv.org/pdf/2612.15352v1#page=9)

{% assign evidence_figure = page.figures[1] %}
{% include paper-figure.html figure=evidence_figure lang="ko" %}

그렇다면 첫날 아침에 규칙을 적은 안내서를 미리 건네도 비슷한 결과를 얻을까? 두 번째 실험은 말로 설명할 수 있는 규칙 전부를 첫 prompt에 넣은 조건과, 일하면서 규칙을 발견하는 조건을 같은 두 현장에서 비교했다. 첫날 Astra는 사전 공개 시 45.5%, 비공개 시 31.8%였다. 6–10일에는 비공개 62.7%, 공개 53.6%로 순서가 뒤집힌다. DeepSeek에서도 첫날에는 비공개 9.1%, 공개 18.2%였고 후반에는 각각 25.5%, 8.2%였다. 규칙을 직접 발견해야 했던 조건에서 생성된 파일 수가 1.4–1.8배 많았다. 저자는 기록에서 확인한 grasp 후 낙하 사례와 파일 증가를 로봇이 피드백을 활용해 루틴을 고쳤다는 단서로 해석한다. 어느 메모나 루틴이 특정 배달을 살렸는지 밝히려면 파일 내용을 따로 바꾸어 보는 실험이 필요하다. 그림 5·6은 이 두 실험의 점추정값을 제시한다. [그림 6, §6.2](https://arxiv.org/pdf/2612.15352v1#page=9)

사용자 확인을 채점에 쓸 수 있을지는 주평가 960일 전체로 돌아가 조사했다. 여기서 비교하는 값은 매일 예정된 하위 요청 가운데 각 평가자가 완료로 본 비율이다. 모델별 평균에서는 두 평가의 Pearson 상관계수가 0.998이지만, 하루 단위에서는 410일에 걸쳐 판정이 달랐다. 314일에는 모의 사용자가 물리적 검사보다 많이, 96일에는 적게 완료로 인정했다. 일일 완료율의 평균 절대 오차는 nav에서 8.0%p, motors에서 4.4%p였다. 거주자는 로봇이 책상에 도착하는 모습을 보고 매끄러운 완료 보고를 들을 수 있지만, 컵이 기울었거나 잘못된 받침면에 놓였는지는 시야에서 놓칠 수 있다. 시뮬레이터의 물체 상태를 직접 읽는 verifier는 그 세부 조건까지 확인한다. 전체 순위가 비슷해도 어느 날 실제로 어떤 일을 끝냈는지를 물으면 답이 달라지는 이유다. [그림 7, §6.3](https://arxiv.org/pdf/2612.15352v1#page=10) · [표 7](https://arxiv.org/pdf/2612.15352v1#page=18)

## 추가 분석

RDE에서는 사람이 어제 지적한 일이 오늘 코드의 어느 행동을 바꾸는지 뒤따라가면서 작업 결과를 독립적으로 채점할 수 있다. 매일 요청이 반복된다는 설계 덕분에 로봇은 바로 그 루틴을 만들게 했던 일에 다음 날 다시 적용할 기회를 얻는다. [§§3.4–3.5](https://arxiv.org/pdf/2612.15352v1#page=6)

**한계(저자).** 실험은 MuJoCo와 범용 코딩 harness에서 이루어졌으며, 로봇 전용 harness의 효과와 실물 로봇에서의 성능은 후속 평가에 남아 있다. [§7](https://arxiv.org/pdf/2612.15352v1#page=12)

**확인 제안.** 두 작업장의 초기 장면을 맞추고 메모만 보존, 실행 코드만 보존, 둘 다 보존, 모두 초기화하는 조건을 비교한 뒤 어느 채점 항목이 바뀌는지 추적할 수 있다. [그림 5](https://arxiv.org/pdf/2612.15352v1#page=9)

### 관련 논문

- [로봇의 재귀적 자기 개선을 다룬 48개 연구가 입증한 범위](/paper/p/2612.06775/)
- [RoboRSIBench가 연습의 효과를 다른 과제에서 검증하는 방법](/paper/p/2612.25122/)
- [Thinker-RSI가 스스로 검증 방식을 바꿀 때의 효과](/paper/p/2612.18668/)
