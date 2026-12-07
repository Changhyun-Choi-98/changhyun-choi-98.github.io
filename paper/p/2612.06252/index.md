---
layout: paper-brief
nav_exclude: true
section: paper
title: 'Agentic Data Curation: Coding Agents Can Train Policies to Privileged-Code Success Rates'
paper_id: arxiv:2612.06252
permalink: /paper/p/2612.06252/
comment_id: paper-2612.06252
date: 2026-12-07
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
---

## At a Glance

- **Problem.** A scripted teacher with access to simulator state can solve a task while producing demonstrations a camera-based student cannot imitate.
- **Contribution.** A coding agent trains and evaluates the student, diagnoses failures and revises the training pipeline before deployment.
- **Novelty.** Aligning a failed rollout to nodes of the teacher’s program helps locate the first missed grasp, transition or recovery.
- **Evidence.** On 200 held-out scenes per single task, the final student averaged 98.0% and the privileged teacher 99.1%.
- **Limitation.** Demonstration count, perturbations and training length can all change. The aggregate gain combines these interventions.

{% include paper-figure.html figure=page.figures.first lang="en" %}

## Mechanism

The teacher is a graph of perception and motion primitives. The student keeps its own architecture, observation interface and imitation objective. Development rollouts are aligned to the teacher’s execution stages. If the first failure repeatedly occurs near grasp closure, the agent can change approach clearance, collect recovery examples or change the executed chunk length. In noise-injected collection the teacher’s intended action is the label. Development evaluations guide revisions; final scoring uses held-out scenes. At deployment the student runs the learned policy. [Method and design](https://arxiv.org/pdf/2612.06252v1#page=4)

## Evidence

| Setting and comparison | Result | Source |
| --- | --- | --- |
| Simulation · eleven single-task policies | Public benchmark data gave 34.5% mean success, initial code-generated data 31.4%, and the final pipeline 98.0%. The 31.4% control isolates the starting teacher dataset. | [Table 2](https://arxiv.org/pdf/2612.06252v1#page=6) |
| Hardware · two bimanual digital-twin tasks | The policies were trained in simulation and evaluated on 20 physical trials per task. Insert Plate and Tape in Drawer achieved 100% and 95%, respectively. | [Table 4](https://arxiv.org/pdf/2612.06252v1#page=7) |

## Further Analysis

The teacher succeeding on every scene can conceal an observation or recovery problem for the student. Aligning failures by task stage gives the data editor a specific intervention to try. The substantial development and training budgets belong in any comparison with an agent that acts online. [p. 4](https://arxiv.org/pdf/2612.06252v1#page=4) · [p. 6](https://arxiv.org/pdf/2612.06252v1#page=6) · [p. 7](https://arxiv.org/pdf/2612.06252v1#page=7)

<!-- paper:ko -->

## 한눈에 보기

- **기존 문제.** 시뮬레이터 상태를 아는 코드 교사는 과제를 풀면서도 카메라를 보는 학생이 따라 하기 어려운 시연을 만들 수 있다.
- **기여.** coding agent가 배포 전에 학생을 학습·평가하고 실패를 진단해 학습 과정을 수정한다.
- **핵심 설계.** 실패 rollout을 교사 프로그램의 노드와 맞춰 처음 어긋난 파지·단계 전환·복구 지점을 찾는다.
- **검증.** 단일 task당 held-out 장면 200개에서 최종 학생 평균은 98.0%, 특권 정보를 쓰는 교사는 99.1%였다.
- **한계.** 시연 수와 교란, 학습 길이가 함께 달라질 수 있어 전체 향상에는 여러 개입의 효과가 섞인다.

{% include paper-figure.html figure=page.figures.first lang="ko" %}

## 작동 원리

교사는 지각과 동작 primitive로 만든 그래프다. 학생의 architecture, 관측 인터페이스와 모방학습 objective는 유지한다. 개발 rollout을 교사의 단계별 실행에 맞춘다. 파지를 닫는 지점에서 계속 처음 어긋나면 접근 여유를 바꾸거나 복구 시연을 모으거나 실행 chunk 길이를 조절할 수 있다. 잡음을 넣어 수집할 때는 교사가 의도한 행동을 label로 쓴다. 개발 평가로 수정안을 고르고 held-out 장면에서 최종 채점한다. 배포 때는 학습된 학생 policy가 실행된다. [원문 설계](https://arxiv.org/pdf/2612.06252v1#page=4)

## 검증 결과

| 환경·비교 조건 | 결과 | 원문 |
| --- | --- | --- |
| 시뮬레이션 · 11개 단일 task policy | 평균 성공률은 공개 benchmark 데이터 34.5%, 초기 코드 시연 31.4%, 최종 학습 구성 98.0%였다. 31.4%는 초기 교사가 만든 시연으로 출발한 조건이다. | [Table 2](https://arxiv.org/pdf/2612.06252v1#page=6) |
| 실물 · 양팔 digital twin 2개 task | 시뮬레이션에서 학습하고 task당 실물 20회를 평가했다. Insert Plate는 100%, Tape in Drawer는 95%였다. | [Table 4](https://arxiv.org/pdf/2612.06252v1#page=7) |

## 추가 분석

교사가 모든 장면에서 성공해도 학생에게 필요한 관측이나 복구 동작이 빠져 있을 수 있다. 단계별 실패 정렬은 데이터에서 무엇을 바꿀지 특정하게 해 준다. 온라인에서 직접 행동하는 agent와 비교할 때는 배포 전 개발·학습 예산도 포함해야 한다. [p. 4](https://arxiv.org/pdf/2612.06252v1#page=4) · [p. 6](https://arxiv.org/pdf/2612.06252v1#page=6) · [p. 7](https://arxiv.org/pdf/2612.06252v1#page=7)
