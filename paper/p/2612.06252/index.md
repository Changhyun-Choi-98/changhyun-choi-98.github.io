---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Agentic Data Curation: Coding Agents Can Train Policies to Privileged-Code Success Rates'
description: "Agentic Data Curation uses robot failures to revise demonstrations and training. Across eleven tasks, success on held-out simulator scenes rose from 31.4% to 98%."
paper_id: arxiv:2612.06252
permalink: /paper/p/2612.06252/
comment_id: paper-2612.06252
date: 2026-12-07
last_modified_at: 2026-12-18
published_on: 2026-12-03
language: en
comments: true
authors:
  - Xinyue Zhu
  - Shuangyu Xie
  - Kaiyuan Chen
  - Uksang Yoo
  - Yuke Zhu
  - Linxi Fan
  - Spencer Huang
  - Ken Goldberg
affiliations:
  - University of California, Berkeley
  - NVIDIA
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.06252v1
aliases: [Agentic Data Curation, ADC]
resource_links:
  - label: Code
    url: https://github.com/XinyueZhuXY/agentic-data-curation
  - label: Project
    url: https://xinyuezhu.com/agentic-data-curation
  - label: Weights
    url: https://huggingface.co/xinyue-zhu/agentic-data-curation
summary: Agentic Data Curation uses student failures to revise the code that generates demonstrations, the data and the training recipe. Across
  eleven single tasks, learned policies rose from 31.4% to 98.0% success on held-out simulator scenes.
summary_ko: Agentic Data Curation은 학생 policy의 실패로 시연 생성 코드, 데이터, 학습 설정을 고친다. 11개 단일 task에서 학생의 held-out 시뮬레이션 성공률이 31.4%에서 98.0%로 올랐다.
paper_format: method
paper_tags: [domain.robotics, topic.robot-learning, topic.agentic-robotics, contribution.method, artifact.training-recipe, agent.code-generation,
  learning.imitation-learning, goal.success-improvement]
featured_tags: [learning.imitation-learning, datasource.simulation-data, agent.code-generation, transfer.sim-to-real]
conditions:
  - label: Single-task student policies · 200 held-out scenes per task
    source: Table 2 and Fig. 3
    tags: [methodrole.proposed-method, evalenv.simulation, datasource.simulation-data, collectionmethod.scripted-collection, learning.behavior-cloning,
      evalcoverage.multi-task-evaluation, exposure.held-out, protocol.closed-loop-rollout, metric.success-rate]
  - label: Multi-task policy · RoboTwin 2.0
    source: Tables 3 and 6
    tags: [methodrole.proposed-method, lineage.foundation-vla, bench.robotwin-2-0, evalenv.simulation, trainstage.fine-tuning, metric.success-rate]
    base_model: modelname.pi0-5
  - label: Physical ACT policies · two bimanual digital twins
    source: §4, Tables 4 and 6
    tags: [methodrole.proposed-method, evalenv.real-robot, modelname.act, armcount.bimanual, eef.parallel-gripper, transfer.sim-to-real, exposure.zero-shot,
      metric.success-rate, protocol.closed-loop-rollout]
figures:
  - image: /paper/p/2612.06252/images/figure-1.webp
    alt:
      en: Teacher–student gap, data repair loop and policy results
      ko: 교사·학생 격차와 데이터 수정, policy 평가
    caption:
      en: Start at the teacher and student on the left, then trace how a failed student rollout changes the demonstrations used in the next round.
      ko: 왼쪽의 교사·학생 격차에서 출발해 학생의 실패가 다음 학습에 쓸 시연 수정으로 이어지는 과정을 볼 수 있다.
    locator: Fig. 1
    source: https://arxiv.org/pdf/2612.06252v1#page=1
  - image: /paper/p/2612.06252/images/figure-4.webp
    alt:
      en: Coffee student failures aligned to teacher nodes and a diagnosis-to-retest workflow
      ko: 커피 과제에서 교사 단계에 맞춘 학생 실패와 재학습 검증 절차
    caption:
      en: The top panel counts the node where an attempt first diverges and the outcome it eventually reaches. Read the wrist-angle comparison beside those counts before attributing failures to a data flaw.
      ko: 위 패널에서 최초로 어긋난 단계와 최종 실패 유형을 각각 센다. 오른쪽 손목 각도별 비교까지 보아야 어떤 시연 차이가 데이터 문제였는지 해석할 수 있다.
    locator: Fig. 4
    source: https://arxiv.org/pdf/2612.06252v1#page=7
---

## At a Glance

- **Problem.** A scripted teacher with access to simulator state can solve a task while producing demonstrations a camera-based student cannot imitate.
- **Contribution.** A coding agent trains and evaluates the student, diagnoses failures and revises the training pipeline before deployment.
- **Novelty.** Aligning a failed rollout to nodes of the teacher’s program helps locate the first missed grasp, transition or recovery.
- **Evidence.** On 200 held-out scenes per single task, the final student averaged 98.0% and the privileged teacher 99.1%.
- **Limitation.** Demonstration count, perturbations and training length can all change. The aggregate gain combines these interventions.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

### Why a successful teacher can produce a failing student

The coding agent writes a teacher as a graph of stages such as approach, grasp, lift and place. During data collection that program may read privileged simulator state. The student must act from its own observations and learns by imitating recorded actions. A teacher that waits for a hidden condition or chooses different grasps in two visually similar states can be an excellent controller and a poor source of labels. On MimicGen Coffee the initial teacher grasped the pod at two wrist angles. The student failed more often at the rarer angle. That diagnosis requires looking at the demonstrations, not just counting the teacher’s successes. [Teacher–student gap](https://arxiv.org/pdf/2612.06252v1#page=3) · [Coffee example, Fig. 4](https://arxiv.org/pdf/2612.06252v1#page=7)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="en" %}

### Change the demonstrations and retest the policy

First, collect successful rollouts from the initial teacher, train the baseline student, then run its checkpoint on separate development scenes. An analysis tool aligns failed student trajectories with teacher stages and reports the **first divergence**. The agent inspects video, compares measurements across successes and failures and asks whether the student can observe the relevant cue, whether the labels agree, and whether examples cover likely mistakes. In the dual-bottle task, small errors caused slipping because the teacher’s nominal grasps used the fingertips. Moving the demonstration grasp deeper gave the student more margin. In assembly tasks the agent can instead add noise to executed teacher actions or push an object during a chosen stage. The logged label remains the teacher’s **intended** corrective action, so the student sees both the off-center state and a useful way back. [Collection and alignment](https://arxiv.org/pdf/2612.06252v1#page=4) · [Repair examples](https://arxiv.org/pdf/2612.06252v1#page=8)

The agent may change the data mixture, demonstration count, training duration or how many actions the student executes before replanning. Each iteration trains and evaluates a student again. Held-out scenes are separate. Only aggregate success is returned and submissions are capped. The final deployed controller is the student policy. On the two physical digital-twin transfers it received no real demonstrations or fine-tuning. Thus the intervention that crossed into hardware was a policy trained on revised simulation data, not the privileged teacher or the coding agent running alongside the robot. [Development and stopping](https://arxiv.org/pdf/2612.06252v1#page=3) · [Evaluation protocol](https://arxiv.org/pdf/2612.06252v1#page=4) · [Physical results, Table 4](https://arxiv.org/pdf/2612.06252v1#page=7)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · eleven single-task policies | Public benchmark data gave 34.5% mean success, initial code-generated data 31.4%, and the final pipeline 98.0%. The 31.4% control isolates the starting teacher dataset. | [Table 2](https://arxiv.org/pdf/2612.06252v1#page=6) |
| Hardware · two bimanual digital-twin tasks | The policies were trained in simulation and evaluated on 20 physical trials per task. Insert Plate and Tape in Drawer achieved 100% and 95%, respectively. | [Table 4](https://arxiv.org/pdf/2612.06252v1#page=7) |

## Further Analysis

The teacher succeeding on every scene can conceal an observation or recovery problem for the student. Aligning failures by task stage gives the data editor a specific intervention to try. The substantial development and training budgets belong in any comparison with an agent that acts online. [p. 4](https://arxiv.org/pdf/2612.06252v1#page=4) · [p. 6](https://arxiv.org/pdf/2612.06252v1#page=6) · [p. 7](https://arxiv.org/pdf/2612.06252v1#page=7)

### Related Papers

- [Why SCORE keeps missed grasps in its demonstrations](/paper/p/2606.27475/)
- [How FOCUS uses earlier frames to select demonstrations](/paper/p/2612.29411/)
- [How SAVER learns recovery from successful demonstrations](/paper/p/2612.16278/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 시뮬레이터 상태를 아는 코드 교사는 과제를 풀면서도 카메라를 보는 학생이 따라 하기 어려운 시연을 만들 수 있다.
- **기여.** coding agent가 배포 전에 학생을 학습·평가하고 실패를 진단해 학습 과정을 수정한다.
- **핵심 설계.** 실패 rollout을 교사 프로그램의 노드와 맞춰 처음 어긋난 파지·단계 전환·복구 지점을 찾는다.
- **검증.** 단일 task당 held-out 장면 200개에서 최종 학생 평균은 98.0%, 특권 정보를 쓰는 교사는 99.1%였다.
- **한계.** 시연 수와 교란, 학습 길이가 함께 달라질 수 있어 전체 향상에는 여러 개입의 효과가 섞인다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

### 잘하는 교사가 잘 배우기 어려운 데이터를 만들 수 있다

코딩 agent가 접근·grasp·들기·놓기 같은 단계로 교사 프로그램을 작성한다. 데이터 수집 중 교사는 시뮬레이터 내부 상태에 접근할 수 있다. 학생 policy는 자신의 관측으로만 행동하고 기록된 동작을 모방한다. 교사가 보이지 않는 조건을 기다리거나 겉보기에는 같은 장면에서 서로 다른 grasp를 고르면, 교사 자체는 잘해도 학생에게 모호한 정답이 생긴다. MimicGen Coffee의 초기 교사는 커피 캡슐을 두 가지 손목 각도로 잡았고 학생은 더 드문 각도에서 자주 실패했다. 교사의 성공 횟수만으로는 드러나지 않고 시연들을 서로 비교해야 발견되는 문제다. [교사–학생 격차](https://arxiv.org/pdf/2612.06252v1#page=3) · [커피 사례, Fig. 4](https://arxiv.org/pdf/2612.06252v1#page=7)

{% assign trace_figure = page.figures[1] %}
{% include paper-figure.html figure=trace_figure lang="ko" %}

### 데이터를 어떻게 고치고 다시 평가하나

먼저 초기 교사의 성공 시연으로 학생을 학습하고 개발 장면에서 그 checkpoint를 실행한다. 분석 도구가 실패한 학생 trajectory를 교사의 단계에 맞춰 **처음 갈라진 지점**을 찾는다. Agent는 영상을 보고 성공·실패 시행의 측정값을 비교해 필요한 단서가 눈에 보이는지, 시연 간 정답이 일관적인지, 흔한 오차를 겪는 예가 있는지 확인한다. 두 병 잡기에서는 교사가 손끝에 가깝게 잡아 학생이 조금만 덜 접근해도 병이 미끄러졌다. 시연에서부터 깊게 잡도록 바꾸면 허용 오차가 커진다. 조립 과제에서는 교사의 실행 동작에 noise를 섞거나 특정 단계에서 물체를 밀어 복구 예시를 만들 수 있다. 저장하는 정답은 교사가 **의도한 보정 action**이다. 따라서 학생은 어긋난 상태와 그곳에서 돌아오는 동작을 함께 본다. [데이터 수집과 정렬](https://arxiv.org/pdf/2612.06252v1#page=4) · [실제 수정 사례](https://arxiv.org/pdf/2612.06252v1#page=8)

Agent는 데이터 혼합 비율·시연 수·학습 길이·다시 관측하기 전 실행할 action 수를 조정하고 매번 학생을 다시 학습·평가한다. Held-out 장면은 개발용과 분리하고, 제출 횟수를 제한하며 합산 성공률만 돌려준다. 마지막에 로봇이 실행하는 것은 학생 policy다. 두 실물 digital-twin 전이 과제에서는 실물 시연이나 fine-tuning을 사용하지 않았다. 즉 실물로 옮겨간 것은 고친 시뮬레이션 데이터로 학습한 policy이고, 특권 상태를 읽는 교사나 데이터 큐레이션 agent가 로봇 옆에서 제어한 결과와는 구분된다. [개발 종료 기준](https://arxiv.org/pdf/2612.06252v1#page=3) · [평가 절차](https://arxiv.org/pdf/2612.06252v1#page=4) · [실물 결과, Table 4](https://arxiv.org/pdf/2612.06252v1#page=7)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 11개 단일 task policy | 평균 성공률은 공개 benchmark 데이터 34.5%, 초기 코드 시연 31.4%, 최종 학습 구성 98.0%였다. 31.4%는 초기 교사가 만든 시연으로 출발한 조건이다. | [Table 2](https://arxiv.org/pdf/2612.06252v1#page=6) |
| 실물 · 양팔 digital twin 2개 task | 시뮬레이션에서 학습하고 task당 실물 20회를 평가했다. Insert Plate는 100%, Tape in Drawer는 95%였다. | [Table 4](https://arxiv.org/pdf/2612.06252v1#page=7) |

## 추가 분석

교사가 모든 장면에서 성공해도 학생에게 필요한 관측이나 복구 동작이 빠져 있을 수 있다. 단계별 실패 정렬은 데이터에서 무엇을 바꿀지 특정하게 해 준다. 온라인에서 직접 행동하는 agent와 비교할 때는 배포 전 개발·학습 예산도 포함해야 한다. [p. 4](https://arxiv.org/pdf/2612.06252v1#page=4) · [p. 6](https://arxiv.org/pdf/2612.06252v1#page=6) · [p. 7](https://arxiv.org/pdf/2612.06252v1#page=7)

### 관련 논문

- [SCORE가 파지에 실패한 시연을 남겨 두는 이유](/paper/p/2606.27475/)
- [FOCUS가 이전 관측을 활용해 시연을 선별하는 방법](/paper/p/2612.29411/)
- [SAVER가 성공한 시연으로 오류 복구를 학습하는 방법](/paper/p/2612.16278/)
