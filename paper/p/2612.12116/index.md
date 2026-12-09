---
layout: paper-brief
nav_exclude: true
section: paper
title: 'WrenchVLA: Learning Direct Wrench Control from Motion Demonstrations'
paper_id: arxiv:2612.12116
permalink: /paper/p/2612.12116/
comment_id: paper-2612.12116
date: '2026-12-09'
published_on: '2026-12-07'
language: en
comments: true
authors:
- Yannik Blei
- Reihaneh Mirjalili
- Seongjin Bien
- Michael Krawez
- Lukas Rosenberger Schmid
- Wolfram Burgard
affiliations:
- University of Technology Nuremberg
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.12116v1
aliases:
- WrenchVLA
resource_links: []
summary: WrenchVLA learns to emit three forces and three torques at the end effector from motion demonstrations. The SmolVLA native model reached 99.2% on Press Plate and 20/20 on hardware gear insertion. The position model achieved 62.5% and 18/20.
summary_ko: WrenchVLA는 말단 힘 세 성분과 토크 세 성분을 행동으로 예측하고 시연 운동으로 학습한다. SmolVLA 기반 native 모델은 Press Plate 99.2%, FR3 실물 기어 삽입 20/20을 기록했다. 대응 위치 모델은 62.5%, 18/20이었다.
paper_format: method
paper_tags:
- domain.robotics
- topic.contact-rich-manipulation
- action.wrench-command
- family.vla
- contribution.method
- objective.forward-dynamics
- mechanism.regression
featured_tags:
- topic.contact-rich-manipulation
- action.wrench-command
- family.vla
- contribution.method
conditions:
- label: Real Franka FR3 gear insertion, 20 trials per policy
  source: Table I, §V-A
  tags:
  - evalenv.real-robot
  - armmodel.franka-research-3
  - task.insertion
  - metric.success-rate
  - action.wrench-command
  - family.vla
  - modelname.pi0-5
- label: Simulated ForceBench Faucet Turn, LIBERO and Press Plate
  source: §V, Tables I–II
  tags:
  - evalenv.simulation
  - bench.forcebench
  - bench.libero
  - action.wrench-command
  - metric.success-rate
  - metric.latency
  - objective.forward-dynamics
- label: Native and adapter dynamics objectives
  source: §IV, Eqs. 8–12
  tags:
  - mechanism.regression
  - action.wrench-command
  - execution.action-chunking
  - objective.action-regression
- label: Native and adapter policies initialized from π0.5
  source: §V-A
  tags:
  - methodrole.proposed-method
  - modelname.pi0-5
  base_model: modelname.pi0-5
figures:
- image: /paper/p/2612.12116/images/figure-2.webp
  alt:
    en: The adapter consumes a reference path. The native variant emits wrench chunks from the action expert.
    ko: 위치 계획을 받는 adapter와 action expert에서 wrench를 출력하는 native 구조를 비교한다.
  caption:
    en: The adapter consumes a reference path. The native variant emits wrench chunks from the action expert.
    ko: 위치 계획을 받는 adapter와 action expert에서 wrench를 출력하는 native 구조를 비교한다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.12116v1#page=4
- image: /paper/p/2612.12116/images/figure-1.webp
  alt:
    en: A motion demonstration supervises the wrench through the motion produced by differentiable dynamics.
    ko: 예측한 wrench를 동역학으로 움직임으로 바꿔 시연 궤적과 대조하는 흐름이다.
  caption:
    en: A motion demonstration supervises the wrench through the motion produced by differentiable dynamics.
    ko: 예측한 wrench를 동역학으로 움직임으로 바꿔 시연 궤적과 대조하는 흐름이다.
  locator: Fig. 1
  source: https://arxiv.org/pdf/2612.12116v1#page=1
---

## At a Glance

- **Problem.** Pose demonstrations rarely contain the commanded contact wrench needed for supervised force control.
- **Contribution.** WrenchVLA learns to emit three forces and three torques at the end effector from motion demonstrations.
- **Novelty.** Differentiable dynamics maps predicted commands to motion. Pose and velocity errors against demonstrations provide gradient signals.
- **Evidence.** The SmolVLA native model reached 99.2% on Press Plate and 20/20 on hardware gear insertion. The position model achieved 62.5% and 18/20.
- **Limitation.** A commanded end-effector wrench differs from fingertip contact sensing. Long movements and off-center grasps can accumulate error.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

Press Plate demands different steady forces at the same surface. The native model uses robot-state and learned query tokens in an action expert attached to a frozen vision-language backbone. It regresses K=24 six-axis commands. A separate adapter variant maps a position planner’s reference trajectory to wrench commands. [§IV-B, Fig. 2](https://arxiv.org/pdf/2612.12116v1#page=4)

During training, task-space inertia, damping and measured or reconstructed external wrench propagate each predicted command. Demonstrated poses and velocities supervise the rollout, optionally anchored by reconstructed labels. At execution a low-level controller applies the commanded wrench with damping. Gripper commands have a separate output. [§IV-A, Eq. 8](https://arxiv.org/pdf/2612.12116v1#page=3)

## Evidence

| Setting | Comparison and result | Source |
| --- | --- | --- |
| Simulated force and position goals | Press Plate counts a settled force within 20% of the 5, 15 or 30 N target. SmolVLA position and native control achieved 62.5% and 99.2%. Both reached 64.1% over 2,000 LIBERO rollouts across 40 tasks. | [Table I](https://arxiv.org/pdf/2612.12116v1#page=4) |
| Physical gear insertion and model timing | Physical FR3 gear insertion used 200 expert demonstrations and 20 trials per condition. SmolVLA position, adapter and native policies solved 18, 18 and 20 trials. The 52 versus 215 ms H100 forward times come from a separate π0.5 regression versus flow comparison. | [§V, Table II](https://arxiv.org/pdf/2612.12116v1#page=5) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="en" %}

## Further Analysis

Pose accuracy, load regulation and inference cost answer different questions. Direct wrench control has particularly informative evidence where reaching the pose alone cannot satisfy the force criterion. [§V, Table II](https://arxiv.org/pdf/2612.12116v1#page=5)

**Proposed check.** Match demonstration count and backbone on a pressing task with independently varied pose and load targets. Measure both pose error and settled-force error.

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 기존 위치 시연에는 접촉력 명령 라벨이 드물어 말단 힘을 직접 제어하는 정책을 지도하기 어렵다.
- **기여.** WrenchVLA는 말단 힘 세 성분과 토크 세 성분을 행동으로 예측하고 시연 운동으로 학습한다.
- **핵심 설계.** 미분 가능한 동역학이 예측한 wrench를 자세·속도 변화로 바꾼 뒤 시연 궤적과의 오차를 역전파한다.
- **검증.** SmolVLA 기반 native 모델은 Press Plate 99.2%, FR3 실물 기어 삽입 20/20을 기록했다. 대응 위치 모델은 62.5%, 18/20이었다.
- **한계.** 말단 wrench 행동과 손끝별 접촉 센서는 물리량의 위치와 용도가 다르다. 긴 이동과 편심 파지는 오차가 누적됐다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

Press Plate에서 언어가 지시한 강도를 실행하려면 같은 위치에 도달해도 서로 다른 하중을 유지해야 한다. Native 모델은 고정한 시각·언어 backbone에 연결된 action expert에 로봇 상태와 학습 가능한 query를 넣어 K=24개의 6축 명령을 회귀한다. 별도 adapter는 위치 계획을 받아 wrench로 변환한다. [§IV-B, Fig. 2](https://arxiv.org/pdf/2612.12116v1#page=4)

학습할 때 질량 관성, 감쇠와 측정 또는 재구성한 외력으로 예측 명령의 운동을 적분한다. 목표는 시연의 자세·속도이며 선택적으로 역산된 명령에 고정하는 손실을 더한다. 실행 때는 예측한 wrench와 감쇠를 저수준 제어기에 전달한다. 그리퍼 개폐는 별도 출력이다. [§IV-A, Eq. 8](https://arxiv.org/pdf/2612.12116v1#page=3)

## 검증 결과

| 평가 조건 | 비교와 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 힘·위치 목표 | Press Plate는 5·15·30 N 목표의 ±20% 이내에서 안정된 시행을 성공으로 센다. SmolVLA의 위치 모델 62.5%, native 99.2%였다. 40개 LIBERO 과제 2,000 rollout에서는 둘 다 64.1%였다. | [Table I](https://arxiv.org/pdf/2612.12116v1#page=4) |
| 실물 기어 삽입과 모델 순전파 시간 | 실물 FR3 기어 삽입에서는 200개 전문가 시연으로 학습하고 조건당 20회를 평가했다. SmolVLA 위치·adapter·native 결과는 18/20, 18/20, 20/20이다. H100 순전파 52 ms와 215 ms는 별도 π0.5 회귀·flow 실험이다. | [§V, Table II](https://arxiv.org/pdf/2612.12116v1#page=5) |

{% assign result_figure = page.figures[1] %}
{% include paper-figure.html figure=result_figure lang="ko" %}

## 추가 분석

동일한 wrench 행동이라도 위치 정확도, 하중 유지, 추론 시간은 별도 성능이다. 직접 제어의 이득은 힘이 성공 기준인 과제에서 우선 해석할 근거가 있다. [§V, Table II](https://arxiv.org/pdf/2612.12116v1#page=5)

**확인 제안.** 위치와 접촉력 목표가 서로 다른 안전한 누르기 과제에서 시연 수와 backbone을 맞추고, 목표 힘 오차와 위치 오차를 동시에 비교한다.
