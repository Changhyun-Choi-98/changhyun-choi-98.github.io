---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Code as DAgger: Teaching Robot Policies to Recover through Agentic Coding'
description: "Code as DAgger generates recovery demonstrations by simulating robot mistakes. Adding these examples raised mean success on two real dual-arm tasks from 52% to 70%."
paper_id: arxiv:2612.10332
permalink: /paper/p/2612.10332/
comment_id: paper-2612.10332
date: '2026-12-08'
last_modified_at: 2026-12-18
published_on: '2026-12-07'
language: en
comments: true
authors:
- Shunkai Zhou
- Puzhen Yuan
- Yanjiang Guo
- Yingdian Cao
- Jianyu Chen
- Hongbin Zha
affiliations:
- Peking University
- Robotera
- Tsinghua University
- Anqing Normal University
venue: arXiv preprint
paper_version: v1
paper_url: https://arxiv.org/abs/2612.10332v1
aliases:
- Code as DAgger
resource_links:
- label: Project
  url: https://shunkaizhou.github.io/code-as-dagger/
summary: A coding agent builds recovery data before policy training. On two physical dual-arm tasks, recovery augmentation increased mean success from 52% to 70%.
summary_ko: 코딩 에이전트가 훈련에 쓰일 실패·복구 상태를 미리 생성한다. 실물 AgileX Piper 양팔 두 과제에서 전문가 시연만으로 52%, 시뮬레이션 복구 자료를 추가하면 70%였다.
paper_format: method
paper_tags:
- domain.robotics
- topic.robot-learning
- contribution.method
- agent.failure-recovery
- agent.code-generation
- learning.imitation-learning
featured_tags:
- topic.robot-learning
- contribution.method
- agent.failure-recovery
- agent.code-generation
conditions:
- label: Simulated failure perturbation and recovery · six RoboDojo tasks
  source: §3–4, Table 1
  tags:
  - evalenv.simulation
  - bench.robodojo
  - datasource.synthetic-data
  - collectionmethod.scripted-collection
  - metric.success-rate
- label: Two real Piper arms · block and bowl stacking
  source: Table 3
  tags:
  - evalenv.real-robot
  - armcount.bimanual
  - eef.parallel-gripper
  - datasource.robot-demonstrations
  - transfer.sim-to-real
  - metric.success-rate
  sensors:
  - - modality.rgb
    - cameraview.wrist-camera
    - use.policy-input
  - - modality.rgb
    - cameraview.external-camera
    - use.policy-input
figures:
- image: /paper/p/2612.10332/images/figure-2.webp
  alt:
    en: Code as DAgger — Demonstrations and failed trajectories inform a program that generates recoveries used to train the final policy.
    ko: Code as DAgger · 시연과 실패 이력으로 복구 프로그램을 만든 뒤 최종 policy의 학습 자료를 생성한다.
  caption:
    en: Demonstrations and failed trajectories inform a program that generates recoveries used to train the final policy.
    ko: 시연과 실패 이력으로 복구 프로그램을 만든 뒤 최종 policy의 학습 자료를 생성한다.
  locator: Fig. 2
  source: https://arxiv.org/pdf/2612.10332v1#page=3
---

## At a Glance

- **Problem.** Success-only imitation data omit how to recover after a small deviation.
- **Contribution.** A coding agent builds recovery data before policy training.
- **Novelty.** It studies demonstrations and failed rollouts, edits a perturbation-and-recovery program in simulation, then freezes it to generate trajectories.
- **Evidence.** On two physical dual-arm tasks, recovery augmentation increased mean success from 52% to 70%.
- **Limitation.** The physical comparison also increased the amount of training data. Transfer depends on which failures the simulator covers.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

For block stacking, the agent inspects nominal demonstrations and policy failures, then validates a program that creates and corrects deviations. Changing its perturbation parameters after freezing produces additional trajectories without agent calls. Combining those records with expert demonstrations trains the policy that acts at test time. [Fig. 2](https://arxiv.org/pdf/2612.10332v1#page=3)

Adding successful block-stacking trajectories need not expose the policy to its own failure states. Here the coding agent validates that the perturbation and recovery connect in simulation and then freezes the program. At deployment, the robot acts from the observations using the policy trained on the generated data. [pp. 3–5 §3, Fig. 2](https://arxiv.org/pdf/2612.10332v1#page=3)

## Evidence

Six simulated RoboDojo tasks used 25 rollouts per condition and included a duration-matched data comparison. On two physical six-joint Piper arms with grippers and three cameras, each task had 100 real demonstrations plus 1,000 simulated recovery trajectories for the proposed condition. In 25 trials apiece, blocks rose from 44% to 64% and bowls from 60% to 76%. [pp. 6–9 Tables 1–3](https://arxiv.org/pdf/2612.10332v1#page=9)

| Setting | Comparison | Result | Source |
| --- | --- | --- | --- |
| Physical · blocks | base data → + recovery | 11/25 → 16/25 | [Table 3](https://arxiv.org/pdf/2612.10332v1#page=9) |
| Physical · bowls | base data → + recovery | 15/25 → 19/25 | [Table 3](https://arxiv.org/pdf/2612.10332v1#page=9) |

## Further Analysis

Programmed deviations matter insofar as they resemble policy errors. A duration-matched additional-success-data control on hardware would isolate the value of recovery content. [pp. 6–9 Tables 1–3](https://arxiv.org/pdf/2612.10332v1#page=9)

### Related Papers

- [How ENPIRE scores parallel trials and resets a real robot](/paper/briefs/enpire/)
- [How Code as Policies turns instructions into executable Python](/paper/p/2209.07753/)
- [How SEEK turns a failed grasp into reusable robot code](/paper/p/2611.33915/)

<!-- paper:ko -->


## 한눈에 보기

- **기존 문제.** 성공 시연만으로 학습한 정책은 조금 어긋난 상태에서 적절한 복구 행동을 보지 못한다.
- **기여.** 코딩 에이전트가 훈련에 쓰일 실패·복구 상태를 미리 생성한다.
- **핵심 설계.** 시연과 실패 rollout을 읽어 교란·복구 프로그램을 환경에서 수정한 뒤 동결하고 다양한 복구 궤적을 만든다.
- **검증.** 실물 AgileX Piper 양팔 두 과제에서 전문가 시연만으로 52%, 시뮬레이션 복구 자료를 추가하면 70%였다.
- **한계.** 실물 비교는 훈련 자료량도 증가한다. 시뮬레이션의 교란 분포가 새 물체의 실패를 덮는지는 별도 문제다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

블록 쌓기에서 최초 시연과 정책 실패를 읽고, 에이전트가 상태를 이탈시키고 다시 목표로 돌아오는 프로그램을 검증한다. 동결된 프로그램의 교란 인자만 바꾸면 추가 모델 호출 없이 데이터를 수집할 수 있다. 성공 시연과 복구 궤적을 함께 사용해 하나의 정책을 학습하므로 실행 시 코딩 모델이 필요하지 않다. [Fig. 2](https://arxiv.org/pdf/2612.10332v1#page=3)

같은 블록 쌓기 과제에서 nominal trajectory를 그냥 늘리면 돌아갈 경로를 가르치는 표본은 드물 수 있다. 여기서는 코딩 에이전트가 실패 근처에서 변형과 복구가 실제로 이어지는지 시뮬레이터로 점검하고 프로그램을 고정한다. 로봇이 배포된 뒤에는 생성된 자료로 학습한 policy가 관측에서 행동을 직접 선택한다. [pp. 3–5 §3, Fig. 2](https://arxiv.org/pdf/2612.10332v1#page=3)

## 검증 결과

RoboDojo 6개 과제는 clean·random 조건별로 25회 평가하고 같은 기록 길이를 맞춘 비교도 제공했다. 실물은 6축·그리퍼를 단 두 Piper 팔과 카메라 세 대다. 과제마다 실물 시연 100개에 시뮬레이션 복구 1,000개를 더해 각 25회 평가했다. 블록 44→64%, 그릇 60→76%였다. [pp. 6–9 Tables 1–3](https://arxiv.org/pdf/2612.10332v1#page=9)

| 실험 | 비교 조건 | 결과 | 원문 |
| --- | --- | --- | --- |
| 실물 블록 쌓기 | 기본 시연 → 복구 자료 추가 | 11/25 → 16/25 | [Table 3](https://arxiv.org/pdf/2612.10332v1#page=9) |
| 실물 그릇 쌓기 | 기본 시연 → 복구 자료 추가 | 15/25 → 19/25 | [Table 3](https://arxiv.org/pdf/2612.10332v1#page=9) |

## 추가 분석

교란 생성은 실제 정책이 방문하는 상태와 얼마나 겹치는지에 따라 가치가 달라진다. 실물에도 같은 길이의 추가 성공 시연을 모은 대조가 있으면 복구 데이터 자체의 기여를 더 잘 분리할 수 있다. [pp. 6–9 Tables 1–3](https://arxiv.org/pdf/2612.10332v1#page=9)

### 관련 논문

- [ENPIRE가 실물 실험을 병렬로 채점하고 초기화하는 방법](/paper/briefs/enpire/)
- [Code as Policies가 지시를 실행 가능한 Python 코드로 옮기는 과정](/paper/p/2209.07753/)
- [SEEK가 파지 실패를 재사용 가능한 로봇 코드로 바꾸는 과정](/paper/p/2611.33915/)
